import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createGlslMaterial } from '@/components-3d/materials/shaderMaterials';
import { loadTexture } from '@/components-3d/materials/textureCache';
import { AssetModel } from '@/components-3d/scene/AssetModel';
import { useTexture2D } from '@/components-3d/scene/TexturedPlanes';
import { damDownstreamFaceX } from '@/components-3d/subsystems/SubAReservoirDam';
import { useUiStore } from '@/stores/uiStore';

type V3 = [number, number, number];
const FLAT: V3 = [-Math.PI / 2, 0, 0];
const noRaycast = () => null;

const WATER_PATH: V3[] = [[-42, 62, -6], [-32, 62, -6], [-23, 62, -4], [-15, 62, 0], [-9.5, 28, 0], [-5.5, 0, 0]];
const POWER_PATH: V3[] = [[3.9, 10.6, -2.2], [8.6, 10.8, -6.4], [14.5, 13, -11.5], [25.5, 13.5, -12], [34.5, 17.6, -12], [46, 15.3, -12], [58.5, 17.1, -12]];

function useGlsl(path: string, options: Parameters<typeof createGlslMaterial>[1]) {
  const [material, setMaterial] = useState<THREE.ShaderMaterial | null>(null);
  const optRef = useRef(options);
  useEffect(() => {
    let live = true;
    let made: THREE.ShaderMaterial | null = null;
    createGlslMaterial(path, optRef.current).then((m) => {
      made = m;
      if (live) setMaterial(m);
      else m.dispose();
    }, () => undefined);
    return () => {
      live = false;
      made?.dispose();
    };
  }, [path]);
  return material;
}

/** Tube with the energy-streamline shader and a chevron or arrow strip running along it. */
function FlowRibbon({ points, ribbon, color, speed, radius }: { points: V3[]; ribbon: string; color: string; speed: number; radius: number }) {
  const geometry = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 90, radius, 8, false), [points, radius]);
  const material = useGlsl('shaders/denryu-energy-streamline.glsl', { additive: true });
  const reduced = useUiStore((s) => s.reducedMotion);
  useEffect(() => {
    if (!material) return;
    material.uniforms.uPrimaryColor.value = new THREE.Color(color).convertLinearToSRGB();
    material.uniforms.uIntensity.value = 1.2;
    material.depthWrite = false;
    void loadTexture(ribbon, { srgb: true }).then((t) => {
      material.uniforms.uRibbonTex.value = t;
    });
  }, [material, ribbon, color]);
  useFrame(({ clock }) => {
    if (!material) return;
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uSpeedScale.value = speed;
    material.uniforms.uReducedMotion.value = reduced ? 1 : 0;
  });
  useEffect(() => () => geometry.dispose(), [geometry]);
  return material ? <mesh geometry={geometry} material={material} raycast={noRaycast} renderOrder={5} /> : null;
}

const CAUSTIC_FRAMES = Array.from({ length: 8 }, (_, i) => `textures/caustics/caustics-frame-0${i + 1}.png`);

function Caustics({ at, size, opacity = 0.35 }: { at: V3; size: [number, number]; opacity?: number }) {
  const [frames, setFrames] = useState<THREE.Texture[] | null>(null);
  const ref = useRef<THREE.MeshBasicMaterial>(null);
  const reduced = useUiStore((s) => s.reducedMotion);
  useEffect(() => {
    let live = true;
    Promise.all(CAUSTIC_FRAMES.map((f) => loadTexture(f, { srgb: true }))).then((t) => live && setFrames(t), () => undefined);
    return () => {
      live = false;
    };
  }, []);
  useFrame(({ clock }) => {
    if (frames && ref.current && !reduced) ref.current.map = frames[Math.floor(clock.elapsedTime * 9) % frames.length];
  });
  if (!frames) return null;
  return (
    <mesh position={at} rotation={FLAT} raycast={noRaycast} renderOrder={4}>
      <planeGeometry args={size} />
      <meshBasicMaterial ref={ref} map={frames[0]} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function ScrollingSheet({ tex, geometry, at, rot, size, speed, opacity }: { tex: string; geometry?: THREE.BufferGeometry; at?: V3; rot?: V3; size?: [number, number]; speed: [number, number]; opacity: number }) {
  const base = useTexture2D(tex, { repeat: true });
  const map = useMemo(() => {
    if (!base) return null;
    const t = base.clone();
    t.needsUpdate = true;
    return t;
  }, [base]);
  const reduced = useUiStore((s) => s.reducedMotion);
  useFrame((_, dt) => {
    if (!map || reduced) return;
    map.offset.x += speed[0] * dt;
    map.offset.y += speed[1] * dt;
  });
  if (!map) return null;
  return (
    <mesh geometry={geometry} position={at} rotation={rot} raycast={noRaycast} renderOrder={4}>
      {geometry ? null : <planeGeometry args={size} />}
      <meshBasicMaterial map={map} transparent opacity={opacity} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

/** Whitewater sheet draped over the spillway chute. */
export function SpillwayWater() {
  const geometry = useMemo(() => {
    const steps = 24;
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= steps; i++) {
      const y = THREE.MathUtils.lerp(80, -1, i / steps);
      const x = damDownstreamFaceX(y) + 1.1;
      pos.push(x, y, 13.6, x, y, 24.4);
      uv.push(0, 1 - (i / steps) * 4, 1.5, 1 - (i / steps) * 4);
      if (i < steps) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, []);
  return <ScrollingSheet tex="textures/vfx/water-spillway-whitewater.png" geometry={geometry} speed={[0, 0.9]} opacity={0.85} />;
}

function Sprite({ tex, at, size, opacity = 0.9 }: { tex: string; at: V3; size: [number, number]; opacity?: number }) {
  const map = useTexture2D(tex);
  if (!map) return null;
  return (
    <sprite position={at} scale={[size[0], size[1], 1]} raycast={noRaycast} renderOrder={6}>
      <spriteMaterial map={map} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

function PathSprites({ tex, points, count, size, speed }: { tex: string; points: V3[]; count: number; size: number; speed: number }) {
  const map = useTexture2D(tex);
  const ref = useRef<THREE.Group>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points]);
  const reduced = useUiStore((s) => s.reducedMotion);
  useFrame(({ clock }) => {
    ref.current?.children.forEach((c, i) => {
      c.position.copy(curve.getPointAt((i / count + (reduced ? 0 : clock.elapsedTime * speed)) % 1));
    });
  });
  if (!map) return null;
  return (
    <group ref={ref}>
      {Array.from({ length: count }, (_, i) => (
        <sprite key={i} scale={[size, size, 1]} raycast={noRaycast}>
          <spriteMaterial map={map} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </sprite>
      ))}
    </group>
  );
}

function Spin({ speed, position, children }: { speed: number; position?: V3; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const reduced = useUiStore((s) => s.reducedMotion);
  useFrame((_, dt) => {
    if (ref.current && !reduced) ref.current.rotation.y += speed * dt;
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

const SWIRL: V3[] = Array.from({ length: 24 }, (_, i) => {
  const t = i / 23;
  const a = t * Math.PI * 3.4;
  const r = THREE.MathUtils.lerp(3.3, 0.8, t);
  return [Math.cos(a) * r, THREE.MathUtils.lerp(0.2, -1.6, t ** 1.8), Math.sin(a) * r];
});

/** Optional flow, torque, flux and cooling effects ("Effects" layer). */
export function PlantEffects({ flowRateM3s, electricalPowerW }: { flowRateM3s: number; electricalPowerW: number }) {
  const flow = Math.min(1.6, flowRateM3s / 60);
  const power = Math.min(1.4, electricalPowerW / 44_551_816);
  const partLoad = flowRateM3s > 0.2 && flowRateM3s < 36;
  const ropeMaterial = useGlsl('shaders/w6/denryu-vortex-rope-helical.glsl', {});
  return (
    <group userData={{ isDecorative: true }}>
      <FlowRibbon points={WATER_PATH} ribbon="textures/vfx/streamline-chevron-ribbon.png" color="#36C5D9" speed={flow} radius={0.9} />
      <FlowRibbon points={POWER_PATH} ribbon="textures/vfx/torque-vector-arrow-strip.png" color="#F5B942" speed={power} radius={0.35} />
      <PathSprites tex="textures/vfx/electrical-ac-pulse-sprite.png" points={POWER_PATH} count={6} size={1.1} speed={0.08 * power} />
      <PathSprites tex="textures/vfx/swirl-droplet-sprite.png" points={SWIRL} count={14} size={0.42} speed={0.16 * flow} />
      <Caustics at={[26, -5.3, 2]} size={[24, 16]} />
      <Caustics at={[-62, 85.7, 0]} size={[54, 134]} opacity={0.12} />
      <ScrollingSheet tex="textures/vfx/water-tailrace-flowmap.png" at={[26, -3.7, 2]} rot={FLAT} size={[24, 15]} speed={[-0.05 * flow, 0]} opacity={0.12} />
      <SpillwayFoam />
      <Suspense fallback={null}>
        <Spin speed={-1.2 * flow}>
          <AssetModel file="vfx-meshes/vfx-swirl-ribbon-streamline" />
        </Spin>
        <Spin speed={-1.6 * flow} position={[0, 4.8, 0]}>
          <AssetModel file="vfx-meshes/vfx-torque-vector-ring-3d" />
        </Spin>
        <Spin speed={-1.2 * power} position={[0, 9.8, 0]}>
          <AssetModel file="vfx-meshes/vfx-airgap-flux-loop-3d" />
        </Spin>
        <AssetModel file="vfx-meshes/vfx-cooling-thermal-convection-arrows" position={[0, 9.8, 0]} />
        <AssetModel file="vfx-meshes/vfx-draft-tube-diffuser-streamlines" />
        {[[-14.4, 58, 0], [-11.6, 40, 0], [-8.8, 22, 0], [-6.4, 6, 0]].map((p) => (
          <AssetModel key={p[1]} file="vfx-meshes/vfx-water-chevron-arrow" position={[p[0], p[1], 2.4]} rotation={[0, 0, Math.PI + 0.15]} scale={2.4} />
        ))}
        {[[11.5, 11.6, -9], [30, 15.6, -12], [52, 16, -12]].map((p) => (
          <AssetModel key={p[0]} file="vfx-meshes/vfx-elec-energy-packet" position={p as V3} rotation={[0, 0, -Math.PI / 2]} scale={2} />
        ))}
      </Suspense>
      <Sprite tex="textures/vfx/magnetic-flux-arc-sprite.png" at={[0, 11.9, 0]} size={[4.4, 2.2]} opacity={0.7} />
      <Sprite tex="textures/vfx/thermal-cooling-arrow.png" at={[4.9, 9.9, 0]} size={[2.2, 1.1]} />
      {partLoad && ropeMaterial ? (
        <>
          <mesh position={[0, -2.8, 0]} material={ropeMaterial} raycast={noRaycast}>
            <cylinderGeometry args={[0.35, 0.55, 3, 20, 1, true]} />
          </mesh>
          <ScrollingSheet tex="textures/vfx/cavitation-vortex-rope-noise.png" at={[0, -2.8, 0.7]} size={[1.6, 3]} speed={[0, 0.5]} opacity={0.6} />
        </>
      ) : null}
    </group>
  );
}

function SpillwayFoam() {
  return (
    <>
      <SpillwayWater />
      <Suspense fallback={null}>
        <AssetModel file="vfx-meshes/vfx-spillway-hydraulic-jump-foam" position={[4, -3.4, 19]} />
      </Suspense>
    </>
  );
}

/** Hatched plane and corner frame that show where the section cut runs. */
export function SectionPlane({ axis, constant }: { axis: 'x' | 'y' | 'z'; constant: number }) {
  const frame = useTexture2D('textures/vfx/section-cut-plane-frame.png');
  const hatch = useTexture2D('textures/vfx/section-cap-hatch.png', { repeat: true });
  const hatchMap = useMemo(() => {
    if (!hatch) return null;
    const t = hatch.clone();
    t.repeat.set(10, 8);
    t.needsUpdate = true;
    return t;
  }, [hatch]);
  return (
    <group
      userData={{ isDecorative: true }}
      position={[axis === 'x' ? constant + 0.12 : 0, axis === 'y' ? constant + 0.12 : 12, axis === 'z' ? constant + 0.12 : 0]}
      rotation={[axis === 'y' ? Math.PI / 2 : 0, axis === 'x' ? Math.PI / 2 : 0, 0]}
    >
      {hatchMap ? (
        <mesh raycast={noRaycast}>
          <planeGeometry args={[120, 96]} />
          <meshBasicMaterial map={hatchMap} transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
      ) : null}
      {frame ? (
        <mesh raycast={noRaycast}>
          <planeGeometry args={[120, 96]} />
          <meshBasicMaterial map={frame} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
}
