import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

import { SurfaceMaterials } from '@/components-3d/materials/SurfaceMaterials';
import { AdaptiveQuality, reduceForSoftwareRenderer } from '@/components-3d/scene/AdaptiveQuality';
import { GlbPlant } from '@/components-3d/scene/GlbPlant';
import { CUTAWAY_MODELS, PLANT_STATES } from '@/components-3d/scene/layerCatalog';
import { PlantEffects, SectionPlane, SpillwayWater } from '@/components-3d/scene/PlantEffects';
import { ColorGrade, ScreenOverlay } from '@/components-3d/scene/PostEffects';
import { SceneLayers } from '@/components-3d/scene/SceneLayers';
import { SceneMarkers } from '@/components-3d/scene/SceneMarkers';
import { CloudShadow, ContactShadows, NightLights, Signage } from '@/components-3d/scene/TexturedPlanes';
import { DIAGNOSTICS, occludersOf, SURFACE_SHADERS } from '@/components-3d/scene/visualCatalog';
import { SpatialAudio } from '@/components-3d/scene/SpatialAudio';
import { VisualOverrides } from '@/components-3d/scene/VisualOverrides';
import { viewCubeBridge, ViewCubeTracker } from '@/components-3d/viewer/ViewCube';
import { StudioLighting } from '@/components-3d/StudioLighting';
import { Powerhouse } from '@/components-3d/Powerhouse';
import { CAMERA_PRESETS } from '@/components-3d/presets';
import { SubAReservoirDam } from '@/components-3d/subsystems/SubAReservoirDam';
import { SubBConveyance } from '@/components-3d/subsystems/SubBConveyance';
import { SubCTurbine } from '@/components-3d/subsystems/SubCTurbine';
import { SubDGenerator } from '@/components-3d/subsystems/SubDGenerator';
import { SubEElectrical } from '@/components-3d/subsystems/SubEElectrical';
import { SubFDischarge } from '@/components-3d/subsystems/SubFDischarge';
import { FlowVisualizers, type FlowMode } from '@/components-3d/effects/FlowVisualizers';
import type { SectionCutState } from '@/stores/anatomyStore';
import { useSceneStore } from '@/stores/sceneStore';
import { useUiStore } from '@/stores/uiStore';
import type { ComponentId, RunnerInspectionMode } from '@/types/domain';

const UP = new THREE.Vector3(0, 1, 0);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

function CameraRig({
  presetKey,
  resetTick,
  autoOrbit = false,
  reducedMotion = false,
  onUserOrbitStart,
  onTransitionSettled,
  sweep,
  path,
}: {
  presetKey: string;
  resetTick: number;
  autoOrbit?: boolean;
  reducedMotion?: boolean;
  onUserOrbitStart?: () => void;
  onTransitionSettled?: () => void;
  sweep: OrbitSweep | null;
  path: CameraPath | null;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const animatingRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3(48, 46, 78));
  const goalTargetRef = useRef(new THREE.Vector3(0, 14, 0));
  const userInteractedRef = useRef(false);
  const pathRun = useRef({ id: '', time: 0, label: '', done: false });
  const sweepRun = useRef({ id: '', time: 0, angle: 0 });

  useEffect(() => {
    const preset = CAMERA_PRESETS[presetKey] ?? CAMERA_PRESETS['cam-preset-full-plant'];
    goalPosRef.current.set(...preset.position);
    goalTargetRef.current.set(...preset.target);
    userInteractedRef.current = false;

    if (reducedMotion) {
      camera.position.copy(goalPosRef.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(goalTargetRef.current);
        controlsRef.current.update();
      }
      animatingRef.current = false;
      onTransitionSettled?.();
    } else {
      animatingRef.current = true;
    }
  }, [presetKey, resetTick, reducedMotion, camera, onTransitionSettled]);

  useEffect(() => {
    viewCubeBridge.goTo = (dir) => {
      const ctrl = controlsRef.current;
      if (!ctrl) return;
      const distance = camera.position.distanceTo(ctrl.target);
      goalTargetRef.current.copy(ctrl.target);
      goalPosRef.current.copy(ctrl.target).add(new THREE.Vector3(...dir).normalize().multiplyScalar(distance));
      animatingRef.current = true;
    };
    return () => {
      viewCubeBridge.goTo = null;
    };
  }, [camera]);

  useFrame((_, delta) => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;

    if (path) {
      const run = pathRun.current;
      if (run.id !== path.id) Object.assign(run, { id: path.id, time: 0, label: '' });
      run.time += Math.min(delta, 0.1);
      const frames = path.keyframes;
      const time = path.loop ? run.time % path.durationSec : Math.min(run.time, path.durationSec);
      const next = Math.max(1, frames.findIndex((f) => f.t >= time));
      const a = frames[next - 1];
      const b = frames[next] ?? a;
      const raw = b.t === a.t ? 1 : (time - a.t) / (b.t - a.t);
      const k = raw * raw * (3 - 2 * raw);
      camera.position.lerpVectors(tmpA.set(...a.pos), tmpB.set(...b.pos), k);
      ctrl.target.lerpVectors(tmpA.set(...a.target), tmpB.set(...b.target), k);
      ctrl.update();
      const label = (raw > 0.6 ? b : a).label;
      if (label !== run.label) {
        run.label = label;
        path.onWaypoint?.(label);
      }
      if (!path.loop && run.time >= path.durationSec && !run.done) {
        run.done = true;
        path.onEnd?.();
      }
      return;
    }
    pathRun.current.id = '';
    pathRun.current.done = false;

    if (sweep && !animatingRef.current && !userInteractedRef.current) {
      const run = sweepRun.current;
      if (run.id !== sweep.id) Object.assign(run, { id: sweep.id, time: 0, angle: 0 });
      if (run.time < sweep.durationSeconds) {
        run.time += delta;
        const t = Math.min(1, run.time / sweep.durationSeconds);
        // Out to one side, across to the other, and back to the framing shot.
        const reach = Math.max(...sweep.keyframes.map((f) => Math.abs(f.orbitOffsetDeg)));
        const angle = THREE.MathUtils.degToRad(reach) * -Math.sin(t * Math.PI * 2);
        camera.position.sub(ctrl.target).applyAxisAngle(UP, angle - run.angle).add(ctrl.target);
        run.angle = angle;
        ctrl.update();
      }
    }

    if (animatingRef.current) {
      const alpha = 1 - Math.exp(-5.5 * delta);
      camera.position.lerp(goalPosRef.current, alpha);
      ctrl.target.lerp(goalTargetRef.current, alpha);
      ctrl.update();

      if (
        camera.position.distanceTo(goalPosRef.current) < 0.12 &&
        ctrl.target.distanceTo(goalTargetRef.current) < 0.12
      ) {
        camera.position.copy(goalPosRef.current);
        ctrl.target.copy(goalTargetRef.current);
        ctrl.update();
        animatingRef.current = false;
        onTransitionSettled?.();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={2.5}
      maxDistance={250}
      maxPolarAngle={Math.PI * 0.495}
      autoRotate={autoOrbit && !reducedMotion && !userInteractedRef.current}
      autoRotateSpeed={0.45}
      onStart={() => {
        animatingRef.current = false;
        userInteractedRef.current = true;
        onUserOrbitStart?.();
      }}
    />
  );
}

function CutawayPlinth() {
  return (
    <group userData={{ isDecorative: true, surfaceOwner: 'Plinth' }}>
      {/* Main architectural museum plinth slab */}
      <mesh position={[-10, -9.2, 0]} receiveShadow>
        <boxGeometry args={[230, 2.5, 160]} />
        <meshStandardMaterial color="#1B242E" roughness={0.95} metalness={0.0} />
      </mesh>
      {/* Powerhouse substructure concrete floor & outdoor yard terrace */}
      {/* Solid yard terrace (switchyard + line corridor) rising from the plinth to yard level */}
      <mesh position={[56.25, -0.92, -14.8]} receiveShadow castShadow>
        <boxGeometry args={[87.5, 14.06, 12.4]} />
        <meshStandardMaterial color="#232E3A" roughness={0.95} metalness={0.02} />
      </mesh>
      <mesh position={[56.25, 6.12, -8.62]}>
        <boxGeometry args={[87.5, 0.1, 0.12]} />
        <meshStandardMaterial color="#F5B942" roughness={0.6} />
      </mesh>
      {/* Subtle architectural reference grid */}
      <gridHelper args={[220, 44, '#2B3B4A', '#17202A']} position={[-10, -7.92, 0]} />
    </group>
  );
}

export interface OrbitSweep {
  id: string;
  durationSeconds: number;
  keyframes: { t: number; orbitOffsetDeg: number }[];
}

export interface CameraPath {
  id: string;
  durationSec: number;
  loop: boolean;
  keyframes: { t: number; pos: [number, number, number]; target: [number, number, number]; label: string }[];
  onWaypoint?: (label: string) => void;
  onEnd?: () => void;
}

export interface PlantSceneProps {
  cameraPresetKey?: string;
  cameraResetTick?: number;
  autoOrbit?: boolean;
  explodeFactor?: number;
  sectionCut?: SectionCutState;
  hiddenIds?: Record<string, boolean>;
  isolatedId?: ComponentId | null;
  selectedId?: ComponentId | null;
  hoveredId?: ComponentId | null;
  highlightedIds?: ComponentId[];
  transparentIds?: ComponentId[];
  showLabels?: boolean;
  runnerMode?: RunnerInspectionMode;
  flowMode?: FlowMode;
  guideVaneOpeningPct?: number;
  flowRateM3s?: number;
  angularSpeedRadS?: number;
  electricalPowerW?: number;
  onSelectComponent?: (id: ComponentId) => void;
  onHoverComponent?: (id: ComponentId | null) => void;
  onUserOrbitStart?: () => void;
  onTransitionSettled?: () => void;
  /** Slow orbit around the current target after the camera has arrived. */
  orbitSweep?: OrbitSweep | null;
  /** Scripted flight through fixed waypoints; replaces the preset while set. */
  cameraPath?: CameraPath | null;
}

export function PlantScene({
  cameraPresetKey = 'cam-preset-full-plant',
  cameraResetTick = 0,
  autoOrbit = false,
  explodeFactor = 0,
  sectionCut = { enabled: false, axis: 'z', positionPct: 50 },
  hiddenIds = {},
  isolatedId = null,
  selectedId = null,
  hoveredId = null,
  highlightedIds = [],
  transparentIds = [],
  showLabels = false,
  runnerMode = 'normal',
  flowMode = 'ambient',
  guideVaneOpeningPct = 85,
  flowRateM3s = 60,
  angularSpeedRadS = 26.18,
  electricalPowerW = 44_551_816,
  onSelectComponent,
  onHoverComponent,
  onUserOrbitStart,
  onTransitionSettled,
  orbitSweep = null,
  cameraPath = null,
}: PlantSceneProps) {
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const setWebglContextLost = useUiStore((s) => s.setWebglContextLost);

  // R3F calls gl.forceContextLoss() ~500 ms after a <Canvas> unmounts (route change).
  // That intentional loss must not flip the global fallback flag, so the listener is
  // detached in this effect's cleanup, which runs before R3F's delayed disposal.
  const contextLostCleanupRef = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      contextLostCleanupRef.current?.();
      contextLostCleanupRef.current = null;
    },
    []
  );

  const clippingPlanes = useMemo(() => {
    if (!sectionCut.enabled) return [];
    const frac = sectionCut.positionPct / 100;
    if (sectionCut.axis === 'x') {
      const xVal = THREE.MathUtils.lerp(-50, 50, frac);
      return [new THREE.Plane(new THREE.Vector3(-1, 0, 0), xVal)];
    }
    if (sectionCut.axis === 'y') {
      const yVal = THREE.MathUtils.lerp(-6, 90, frac);
      return [new THREE.Plane(new THREE.Vector3(0, -1, 0), yVal)];
    }
    const zVal = THREE.MathUtils.lerp(-28, 28, frac);
    return [new THREE.Plane(new THREE.Vector3(0, 0, -1), zVal)];
  }, [sectionCut.enabled, sectionCut.axis, sectionCut.positionPct]);

  const scene = useSceneStore();
  const glbPlant = scene.renderMode !== 'standard';
  const state = PLANT_STATES.find((p) => p.id === scene.plantState);
  const analysisTargets = useMemo(() => {
    const shader = SURFACE_SHADERS.find((x) => x.id === scene.surfaceShader && !x.screen);
    if (shader) return [selectedId ?? shader.target];
    return DIAGNOSTICS.find((d) => d.id === scene.diagnostic)?.targets ?? [];
  }, [scene.surfaceShader, scene.diagnostic, selectedId]);
  const effectiveHidden = useMemo(() => {
    const next: Record<string, boolean> = { ...hiddenIds };
    if (sectionCut.enabled && scene.cutawayModels) CUTAWAY_MODELS.forEach((c) => (next[c.hides] = true));
    state?.hides?.forEach((id) => (next[id] = true));
    occludersOf(analysisTargets).forEach((id) => (next[id] = true));
    return next;
  }, [hiddenIds, sectionCut.enabled, scene.cutawayModels, state, analysisTargets]);

  const sharedProps = {
    explodeFactor,
    hiddenIds: effectiveHidden,
    isolatedId,
    selectedId,
    hoveredId,
    highlightedIds,
    transparentIds,
    showLabels,
    clippingPlanes,
    onSelect: onSelectComponent,
    onHover: onHoverComponent,
  };

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 42, near: 0.2, far: 600, position: [48, 46, 78] }}
      gl={{ localClippingEnabled: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        reduceForSoftwareRenderer(gl);
        const canvas = gl.domElement;
        const handleContextLost = (e: Event) => {
          e.preventDefault();
          setWebglContextLost(true);
        };
        canvas.addEventListener('webglcontextlost', handleContextLost, false);
        contextLostCleanupRef.current = () =>
          canvas.removeEventListener('webglcontextlost', handleContextLost, false);
      }}
    >
      <StudioLighting />
      <SurfaceMaterials />
      <AdaptiveQuality />
      {glbPlant ? null : (
        <>
          <CutawayPlinth />
          <Powerhouse clippingPlanes={clippingPlanes} ghosted={Boolean(isolatedId)} />
          <ContactShadows />
        </>
      )}
      <SceneLayers glbPlant={glbPlant} sectionCut={sectionCut.enabled} clippingPlanes={clippingPlanes} />
      {scene.layers.signage && !isolatedId ? <Signage /> : null}
      {scene.nightLights ? <NightLights /> : null}
      {scene.weather === 'wind' || scene.weather === 'river' ? <CloudShadow /> : null}
      {scene.layers.effects ? (
        <PlantEffects flowRateM3s={flowRateM3s} electricalPowerW={electricalPowerW} />
      ) : scene.plantState === 'flood' ? (
        <SpillwayWater />
      ) : null}
      {scene.layers.markers ? (
        <SceneMarkers
          selectedId={selectedId}
          activeIds={highlightedIds}
          explodeFactor={explodeFactor}
          warningAt={state ? (state.hides?.[0] ?? 'comp-spillway') : null}
        />
      ) : null}
      <VisualOverrides selectedId={selectedId} clippingPlanes={clippingPlanes} />
      {scene.colorGrade ? <ColorGrade path={scene.colorGrade} /> : null}
      {scene.postEffect ? <ScreenOverlay path={scene.postEffect} /> : null}
      <ViewCubeTracker />
      <SpatialAudio />

      {sectionCut.enabled && clippingPlanes[0] ? (
        <SectionPlane axis={sectionCut.axis} constant={clippingPlanes[0].constant} />
      ) : null}

      {glbPlant ? (
        <GlbPlant
          mode={scene.renderMode as Exclude<typeof scene.renderMode, 'standard'>}
          explodeFactor={explodeFactor}
          hiddenIds={effectiveHidden}
          isolatedId={isolatedId}
          selectedId={selectedId}
          hoveredId={hoveredId}
          highlightedIds={highlightedIds}
          transparentIds={transparentIds}
          showLabels={showLabels}
          clippingPlanes={clippingPlanes}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        />
      ) : (
        <>
      <SubAReservoirDam {...sharedProps} />
      <SubBConveyance {...sharedProps} />
      <SubCTurbine
        {...sharedProps}
        guideVaneOpeningPct={guideVaneOpeningPct}
        angularSpeedRadS={angularSpeedRadS}
        reducedMotion={reducedMotion}
        runnerMode={runnerMode}
      />
      <SubDGenerator
        {...sharedProps}
        angularSpeedRadS={angularSpeedRadS}
        reducedMotion={reducedMotion}
      />
      <SubEElectrical {...sharedProps} />
      <SubFDischarge {...sharedProps} />
        </>
      )}

      <FlowVisualizers
        mode={flowMode}
        flowRateM3s={flowRateM3s}
        electricalPowerW={electricalPowerW}
        reducedMotion={reducedMotion}
      />

      <CameraRig
        presetKey={cameraPresetKey}
        sweep={orbitSweep}
        path={cameraPath}
        resetTick={cameraResetTick}
        autoOrbit={autoOrbit}
        reducedMotion={reducedMotion}
        onUserOrbitStart={onUserOrbitStart}
        onTransitionSettled={onTransitionSettled}
      />
    </Canvas>
  );
}
