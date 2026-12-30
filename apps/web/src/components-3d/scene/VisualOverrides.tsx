import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createDiagnosticMaterial, createGlslMaterial } from '@/components-3d/materials/shaderMaterials';
import { loadTexture } from '@/components-3d/materials/textureCache';
import { DIAGNOSTICS, SURFACE_SHADERS } from '@/components-3d/scene/visualCatalog';
import { useSceneStore } from '@/stores/sceneStore';
import { useUiStore } from '@/stores/uiStore';
import type { ComponentId } from '@/types/domain';

const ownerId = (obj: THREE.Object3D): string | null => {
  let cur: THREE.Object3D | null = obj;
  while (cur) {
    if (cur.userData.isDecorative) return null;
    if (typeof cur.userData.componentId === 'string') return cur.userData.componentId;
    cur = cur.parent;
  }
  return null;
};

/**
 * Temporarily swaps component materials for a MatCap, a GLSL surface style or a
 * diagnostic map, and puts the originals back afterwards.
 */
export function VisualOverrides({ selectedId, clippingPlanes }: { selectedId: ComponentId | null; clippingPlanes: THREE.Plane[] }) {
  const scene = useThree((s) => s.scene);
  const { matcap, surfaceShader, diagnostic } = useSceneStore();
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const [material, setMaterial] = useState<{ mat: THREE.Material; targets: Set<string> | null } | null>(null);
  const swapped = useRef(new Map<THREE.Mesh, THREE.Material | THREE.Material[]>());
  const tick = useRef(1);

  const shader = SURFACE_SHADERS.find((s) => s.id === surfaceShader && !s.screen);
  const diag = DIAGNOSTICS.find((d) => d.id === diagnostic);

  useEffect(() => {
    let live = true;
    const make = async (): Promise<{ mat: THREE.Material; targets: Set<string> | null } | null> => {
      if (shader) return { mat: await createGlslMaterial(shader.id, { clippingPlanes }), targets: new Set([selectedId ?? shader.target]) };
      if (diag) return { mat: await createDiagnosticMaterial(diag, clippingPlanes), targets: new Set(diag.targets) };
      if (matcap) {
        const tex = await loadTexture(matcap, { srgb: true, repeat: false });
        return { mat: new THREE.MeshMatcapMaterial({ matcap: tex, clippingPlanes, side: THREE.DoubleSide }), targets: null };
      }
      return null;
    };
    make().then(
      (next) => {
        if (live) setMaterial(next);
        else next?.mat.dispose();
      },
      () => live && setMaterial(null),
    );
    return () => {
      live = false;
    };
  }, [shader, diag, matcap, selectedId, clippingPlanes]);

  useEffect(() => {
    tick.current = 1;
    const store = swapped.current;
    return () => {
      store.forEach((original, mesh) => {
        mesh.material = original;
      });
      store.clear();
      material?.mat.dispose();
    };
  }, [material]);

  useFrame(({ clock }, delta) => {
    if (!material) return;
    const uniforms = (material.mat as THREE.ShaderMaterial).uniforms;
    if (uniforms?.uTime && !reducedMotion) uniforms.uTime.value = clock.elapsedTime;
    tick.current += delta;
    if (tick.current < 0.4) return;
    tick.current = 0;
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || mesh.material === material.mat) return;
      const id = ownerId(mesh);
      if (!id || (material.targets && !material.targets.has(id))) return;
      if (!material.targets && (mesh.material as THREE.Material).transparent) return;
      swapped.current.set(mesh, mesh.material);
      mesh.material = material.mat;
    });
  });
  return null;
}
