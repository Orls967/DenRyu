import { useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Clone, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { assetUrl } from '@/assets/registry';

const noRaycast = () => null;

/** Static GLB from `public/models`; instances share geometry and materials. */
export function AssetModel({
  file,
  position,
  rotation,
  scale = 1,
  label,
  labelRange = 40,
  clippingPlanes,
  dropMaterial,
}: {
  file: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  label?: string;
  /** Camera distance in metres within which the label shows. */
  labelRange?: number;
  clippingPlanes?: THREE.Plane[];
  dropMaterial?: string;
}) {
  const { scene } = useGLTF(assetUrl(`models/${file}.glb`));
  const { object, top } = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.raycast = noRaycast;
      if (dropMaterial && (mesh.material as THREE.Material).name === dropMaterial) mesh.visible = false;
      if (clippingPlanes) {
        const clone = (m: THREE.Material) => {
          const c = m.clone();
          c.clippingPlanes = clippingPlanes;
          return c;
        };
        mesh.material = Array.isArray(mesh.material) ? mesh.material.map(clone) : clone(mesh.material);
      }
    });
    const box = new THREE.Box3().setFromObject(root);
    return { object: root, top: [(box.min.x + box.max.x) / 2, box.max.y + 0.25, (box.min.z + box.max.z) / 2] as [number, number, number] };
  }, [scene, clippingPlanes, dropMaterial]);
  return (
    <group position={position} rotation={rotation} scale={scale} userData={{ isDecorative: true, assetFile: file.slice(file.lastIndexOf('/') + 1) }}>
      {clippingPlanes ? <primitive object={object} /> : <Clone object={object} />}
      {label ? <NearLabel text={label} position={top} range={labelRange} /> : null}
    </group>
  );
}

const world = new THREE.Vector3();

function NearLabel({ text, position, range }: { text: string; position: [number, number, number]; range: number }) {
  const [near, setNear] = useState(false);
  const [anchor, setAnchor] = useState<THREE.Group | null>(null);
  useFrame(({ camera }) => {
    if (!anchor) return;
    const now = anchor.getWorldPosition(world).distanceTo(camera.position) < range;
    if (now !== near) setNear(now);
  });
  return (
    <group ref={setAnchor} position={position}>
      {near ? (
        <Html center zIndexRange={[9, 0]} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded border border-subtle bg-surface/90 px-1.5 py-0.5 text-[10px] text-text-secondary">{text}</div>
        </Html>
      ) : null}
    </group>
  );
}
