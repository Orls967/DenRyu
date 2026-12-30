import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { Pause, Play } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import { applySurface } from '@/components-3d/materials/triplanar';
import { GLB_FILE_RULES, GLB_RULES, type SurfaceSpec } from '@/components-3d/materials/surfaceRules';
import { EnvironmentMap } from '@/components-3d/StudioLighting';
import { useUiStore } from '@/stores/uiStore';

export interface Hotspot {
  pos: [number, number, number];
  label: string;
}

function Fit({ object }: { object: THREE.Object3D }) {
  const { camera, controls } = useThree();
  useEffect(() => {
    const box = new THREE.Box3().setFromObject(object);
    if (box.isEmpty()) return;
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const cam = camera as THREE.PerspectiveCamera;
    const dist = (sphere.radius / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2))) * 1.05;
    cam.position.copy(sphere.center).add(new THREE.Vector3(0.75, 0.5, 0.95).normalize().multiplyScalar(dist));
    cam.near = dist / 100;
    cam.far = dist * 20;
    cam.updateProjectionMatrix();
    const orbit = controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    if (orbit) {
      orbit.target.copy(sphere.center);
      orbit.update();
    } else cam.lookAt(sphere.center);
  }, [object, camera, controls]);
  return null;
}

function GlbObject({ file, playing, hotspots }: { file: string; playing: boolean; hotspots?: Hotspot[] }) {
  const { scene, animations } = useGLTF(assetUrl(file));
  const object = useMemo(() => {
    const root = scene.clone(true);
    const name = file.slice(file.lastIndexOf('/') + 1).replace('.glb', '');
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
      mesh.material = mat;
      const spec = GLB_FILE_RULES[name] ?? GLB_RULES[mat.name];
      if (mat.isMeshStandardMaterial && spec) void applySurface(mat, spec, 'high');
    });
    return root;
  }, [scene, file]);
  const { actions, mixer } = useAnimations(animations, object);
  useEffect(() => {
    Object.values(actions).forEach((a) => a?.play());
    return () => {
      Object.values(actions).forEach((a) => a?.stop());
    };
  }, [actions]);
  useEffect(() => {
    mixer.timeScale = playing ? 1 : 0;
  }, [mixer, playing]);
  return (
    <>
      <primitive object={object} />
      <Fit object={object} />
      {hotspots?.map((h) => (
        <Html key={h.label} position={h.pos} center zIndexRange={[5, 0]}>
          <div className="whitespace-nowrap rounded border border-cyan-accent/60 bg-canvas/90 px-1.5 py-0.5 text-[10px] text-text-primary">{h.label}</div>
        </Html>
      ))}
    </>
  );
}

function StlObject({ file }: { file: string }) {
  const [mesh, setMesh] = useState<THREE.Mesh | null>(null);
  useEffect(() => {
    let live = true;
    new STLLoader().loadAsync(assetUrl(file)).then((geo) => {
      if (!live) return;
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#9AA8B5', roughness: 0.55, metalness: 0.2 }));
      m.rotation.x = -Math.PI / 2;
      m.updateMatrixWorld(true);
      setMesh(m);
    }, () => undefined);
    return () => {
      live = false;
    };
  }, [file]);
  return mesh ? (
    <>
      <primitive object={mesh} />
      <Fit object={mesh} />
    </>
  ) : null;
}

function MaterialSample({ spec }: { spec: SurfaceSpec }) {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8C98A4', roughness: 0.6, metalness: 0.35 }), []);
  useEffect(() => {
    let live = true;
    void applySurface(material, spec, 'high').then(() => {
      if (live) material.needsUpdate = true;
    });
    return () => {
      live = false;
    };
  }, [material, spec]);
  return (
    <group ref={group}>
      <mesh material={material} position={[-1.15, 0, 0]}>
        <sphereGeometry args={[1, 64, 48]} />
      </mesh>
      <mesh material={material} position={[1.2, 0, 0]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
      </mesh>
    </group>
  );
}

function Turn({ on, children }: { on: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (on && ref.current) ref.current.rotation.y += dt * 0.25;
  });
  return <group ref={ref}>{children}</group>;
}

/** Small self-contained 3D viewer for one GLB, STL or material sample. */
export default function GlbViewer({
  file,
  material,
  hotspots,
  title,
  height = 260,
}: {
  file?: string;
  material?: SurfaceSpec;
  hotspots?: Hotspot[];
  title: string;
  height?: number;
}) {
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const webgl = useUiStore((s) => s.webglSupported);
  const [playing, setPlaying] = useState(!reducedMotion);
  const animated = Boolean(file?.includes('/animated/'));
  if (!webgl) return <p className="rounded border border-subtle bg-canvas/50 p-3 text-xs text-text-secondary">The 3D viewer needs WebGL2.</p>;
  return (
    <figure className="overflow-hidden rounded border border-subtle bg-canvas">
      <div style={{ height }} className="relative" role="img" aria-label={`3D model: ${title}`}>
        <Canvas dpr={[1, 2]} camera={{ fov: 38, position: [3, 2, 4] }}>
          <color attach="background" args={['#0B1016']} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 6, 5]} intensity={1.8} />
          <directionalLight position={[-5, 2, -4]} intensity={0.8} color="#4AB8D8" />
          <EnvironmentMap path="env/denryu-blade-inspection-studio.hdr" intensity={0.6} />
          <Suspense fallback={null}>
            {file?.endsWith('.stl') ? <StlObject file={file} /> : file ? <GlbObject key={file} file={file} playing={playing} hotspots={hotspots} /> : null}
            {material ? (
              <Turn on={!reducedMotion}>
                <MaterialSample key={material.set} spec={material} />
              </Turn>
            ) : null}
          </Suspense>
          <OrbitControls makeDefault enableDamping autoRotate={!animated && !material && !hotspots && playing} autoRotateSpeed={0.8} />
        </Canvas>
      </div>
      <figcaption className="flex items-center justify-between gap-2 border-t border-subtle px-2.5 py-1.5 text-[11px] text-text-secondary">
        <span className="truncate">{title}</span>
        <span className="flex shrink-0 items-center gap-3">
          {file && !hotspots ? (
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? `Pause ${title}` : `Play ${title}`} className="text-text-primary hover:text-cyan-accent">
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          ) : null}
          {file ? (
            <a href={assetUrl(file)} download className="font-mono text-cyan-accent hover:underline">{file.endsWith('.stl') ? 'STL' : 'GLB'}</a>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}
