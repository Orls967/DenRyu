import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { assetUrl } from '@/assets/registry';
import { loadTexture } from '@/components-3d/materials/textureCache';
import { useSceneStore } from '@/stores/sceneStore';

const CANVAS_COLOR = '#0B1016';

/** Image-based reflections. The HDR streams in after first paint; direct lights cover the wait. */
export function EnvironmentMap({ path, intensity = 0.45 }: { path: string | null; intensity?: number }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!path) return;
    let live = true;
    let target: THREE.WebGLRenderTarget | null = null;
    new RGBELoader().loadAsync(assetUrl(path)).then(
      (hdr) => {
        if (live) {
          hdr.mapping = THREE.EquirectangularReflectionMapping;
          const pmrem = new THREE.PMREMGenerator(gl);
          target = pmrem.fromEquirectangular(hdr);
          pmrem.dispose();
          scene.environment = target.texture;
          scene.environmentIntensity = intensity;
          invalidate();
        }
        hdr.dispose();
      },
      () => undefined,
    );
    return () => {
      live = false;
      if (target && scene.environment === target.texture) scene.environment = null;
      target?.dispose();
    };
  }, [gl, scene, invalidate, path, intensity]);
  return null;
}

function Backdrop({ path }: { path: string | null }) {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    if (!path) return;
    let live = true;
    const previous = scene.background;
    loadTexture(path, { srgb: true }).then(
      (tex) => {
        if (!live) return;
        const sky = tex.clone();
        sky.mapping = THREE.EquirectangularReflectionMapping;
        sky.needsUpdate = true;
        scene.background = sky;
        scene.backgroundIntensity = 0.7;
      },
      () => undefined,
    );
    return () => {
      live = false;
      scene.background = previous instanceof THREE.Color ? previous : new THREE.Color(CANVAS_COLOR);
    };
  }, [scene, path]);
  return null;
}

export function StudioLighting({ reflections = true }: { reflections?: boolean }) {
  const environment = useSceneStore((s) => s.environment);
  const backdrop = useSceneStore((s) => s.backdrop);
  const reduced = useSceneStore((s) => s.qualityReduced);
  const night = useSceneStore((s) => s.nightLights);
  const dim = night ? 0.35 : 1;
  return (
    <>
      <color attach="background" args={[CANVAS_COLOR]} />
      <fog attach="fog" args={[CANVAS_COLOR, 230, 520]} />
      <EnvironmentMap path={reflections && !reduced ? environment : null} intensity={night ? 0.2 : 0.4} />
      <Backdrop path={backdrop} />
      <ambientLight intensity={0.45 * dim} color="#C9D8E8" />
      <hemisphereLight args={['#8CC2E8', '#1A2430', 0.5 * dim]} />
      <directionalLight
        position={[55, 95, 65]}
        intensity={1.55 * dim}
        color="#FFF5E6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={10}
        shadow-camera-far={300}
        shadow-camera-left={-120}
        shadow-camera-right={95}
        shadow-camera-top={110}
        shadow-camera-bottom={-60}
      />
      <directionalLight position={[-65, 50, -45]} intensity={0.65 * dim} color="#4AB8D8" />
      <pointLight position={[0, 12, 0]} intensity={0.8} distance={28} color="#36C5D9" />
    </>
  );
}
