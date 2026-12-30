import { useEffect, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { LUTPass } from 'three/examples/jsm/postprocessing/LUTPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { LUTCubeLoader } from 'three/examples/jsm/loaders/LUTCubeLoader.js';
import { LUTImageLoader } from 'three/examples/jsm/loaders/LUTImageLoader.js';
import { assetUrl } from '@/assets/registry';
import { createGlslMaterial } from '@/components-3d/materials/shaderMaterials';
import { useUiStore } from '@/stores/uiStore';

/** Colour grading through a 3D lookup table. Mounted only while a grade is selected. */
export function ColorGrade({ path }: { path: string }) {
  const { gl, scene, camera, size } = useThree();
  const [lut, setLut] = useState<THREE.Data3DTexture | null>(null);
  useEffect(() => {
    let live = true;
    const loader = path.endsWith('.cube') ? new LUTCubeLoader() : new LUTImageLoader();
    loader.loadAsync(assetUrl(path)).then((r) => live && setLut((r as { texture3D: THREE.Data3DTexture }).texture3D), () => undefined);
    return () => {
      live = false;
    };
  }, [path]);

  const composer = useMemo(() => {
    const c = new EffectComposer(gl, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    c.addPass(new RenderPass(scene, camera));
    c.addPass(new OutputPass());
    return c;
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio());
    composer.setSize(size.width, size.height);
  }, [composer, gl, size]);

  useEffect(() => {
    if (!lut) return;
    const pass = new LUTPass({ lut, intensity: 1 });
    composer.addPass(pass);
    return () => {
      composer.removePass(pass);
      pass.dispose();
    };
  }, [composer, lut]);

  useEffect(() => () => composer.dispose(), [composer]);
  useFrame(() => composer.render(), 1);
  return null;
}

/** Full-view GLSL overlay such as rain on the lens. */
export function ScreenOverlay({ path }: { path: string }) {
  const [material, setMaterial] = useState<THREE.ShaderMaterial | null>(null);
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  useEffect(() => {
    let live = true;
    createGlslMaterial(path, { intensity: path.includes('rain') ? 2.2 : 0.55 }).then((m) => {
      m.vertexShader = 'varying vec2 vUv; varying vec3 vNormal; varying vec3 vWorldPos; varying vec3 vWorldNormal; varying float vDepth;\n#include <clipping_planes_pars_vertex>\nvoid main() { vUv = uv; vNormal = normal; vWorldNormal = normal; vWorldPos = position; vDepth = 0.0; vec4 mvPosition = vec4(position, 1.0); gl_Position = vec4(position.xy, 0.0, 1.0);\n#include <clipping_planes_vertex>\n}';
      m.depthTest = false;
      m.depthWrite = false;
      if (live) setMaterial(m);
      else m.dispose();
    }, () => undefined);
    return () => {
      live = false;
    };
  }, [path]);
  useEffect(() => () => material?.dispose(), [material]);
  useFrame(({ clock }) => {
    if (material && !reducedMotion) material.uniforms.uTime.value = clock.elapsedTime;
  });
  if (!material) return null;
  return (
    <mesh material={material} frustumCulled={false} renderOrder={999} raycast={() => null} userData={{ isDecorative: true }}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
