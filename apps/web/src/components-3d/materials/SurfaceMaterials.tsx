import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLB_FILE_RULES, GLB_RULES, SEASON_RULES, SURFACE_RULES, type SurfaceSpec } from '@/components-3d/materials/surfaceRules';
import { applySurface, clearSurface } from '@/components-3d/materials/triplanar';
import { useSceneStore, type SeasonId } from '@/stores/sceneStore';

function ownerOf(obj: THREE.Object3D): { key: string | null; file: string | null } {
  let cur: THREE.Object3D | null = obj;
  let file: string | null = null;
  while (cur) {
    if (typeof cur.userData.assetFile === 'string') file = cur.userData.assetFile;
    const id = cur.userData.componentId ?? cur.userData.surfaceOwner;
    if (typeof id === 'string') return { key: id, file };
    if (cur.name === 'Powerhouse_Cutaway') return { key: cur.name, file };
    cur = cur.parent;
  }
  return { key: null, file };
}

function resolveSpec(mesh: THREE.Mesh, mat: THREE.MeshStandardMaterial, season: SeasonId): SurfaceSpec | null {
  const { key, file } = ownerOf(mesh);
  const seasonal = SEASON_RULES[season];
  if (seasonal?.[mat.name]) return seasonal[mat.name];
  if (mat.name.startsWith('Mat_')) {
    if (file && GLB_FILE_RULES[file]) return GLB_FILE_RULES[file];
    return GLB_RULES[mat.name] ?? null;
  }
  if (file && GLB_FILE_RULES[file]) return GLB_FILE_RULES[file];
  if (!key) return null;
  const rules = SURFACE_RULES[key];
  const base = rules?.[mat.color.getHexString()] ?? rules?.['*'] ?? null;
  return base && seasonal?.[key] ? seasonal[key] : base;
}

/** Keeps every standard material in the scene matched to its texture set. */
export function SurfaceMaterials() {
  const scene = useThree((s) => s.scene);
  const enabled = useSceneStore((s) => s.texturedMaterials);
  const detail = useSceneStore((s) => s.materialDetail);
  const season = useSceneStore((s) => s.season);
  const elapsed = useRef(1);

  useEffect(() => {
    elapsed.current = 1;
  }, [enabled, detail, season]);

  useFrame((_, delta) => {
    elapsed.current += delta;
    if (elapsed.current < 0.6) return;
    elapsed.current = 0;
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of materials) {
        if (!(m as THREE.MeshStandardMaterial).isMeshStandardMaterial) continue;
        const mat = m as THREE.MeshStandardMaterial;
        const spec = enabled ? resolveSpec(mesh, mat, season) : null;
        if (spec) void applySurface(mat, spec, detail);
        else clearSurface(mat);
      }
    });
  });
  return null;
}
