import * as THREE from 'three';
import { useTexture2D } from '@/components-3d/scene/TexturedPlanes';
import { COMPONENT_BOUNDS } from '@/components-3d/scene/componentBounds';
import { ASSET_MANIFEST_MAP } from '@/components-3d/loaders/plantModelLoader';
import type { ComponentId } from '@/types/domain';

type V3 = [number, number, number];
const FLAT: V3 = [-Math.PI / 2, 0, 0];

function Billboard({ tex, at, size }: { tex: string; at: V3; size: [number, number] }) {
  const map = useTexture2D(`textures/hud-3d/${tex}`);
  if (!map) return null;
  return (
    <sprite position={at} scale={[size[0], size[1], 1]} raycast={() => null} renderOrder={20}>
      <spriteMaterial map={map} transparent depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

function Plate({ tex, at, size, rot = [0, 0, 0] }: { tex: string; at: V3; size: [number, number]; rot?: V3 }) {
  const map = useTexture2D(tex);
  if (!map) return null;
  return (
    <mesh position={at} rotation={rot} raycast={() => null} renderOrder={8}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} transparent side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

const centerOf = (id: ComponentId): V3 => {
  const [min, max] = COMPONENT_BOUNDS[id];
  return [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
};
const radiusOf = (id: ComponentId): number => {
  const [min, max] = COMPONENT_BOUNDS[id];
  return Math.min(16, Math.max(1.6, Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2]) * 0.6));
};

/** Datum flags, rotation and pole markers, and pins for the selected, active and faulted parts. */
export function SceneMarkers({
  selectedId,
  activeIds,
  explodeFactor,
  warningAt,
}: {
  selectedId: ComponentId | null;
  activeIds: ComponentId[];
  explodeFactor: number;
  warningAt: ComponentId | null;
}) {
  const explode = selectedId ? ASSET_MANIFEST_MAP[selectedId]?.explodeVector : null;
  return (
    <group userData={{ isDecorative: true }}>
      <Billboard tex="marker-datum-fsl-flag.svg" at={[-60, 90, 0]} size={[26, 7.4]} />
      <Billboard tex="marker-datum-twl-flag.svg" at={[34, 2.2, 2]} size={[26, 7.4]} />
      <Billboard tex="marker-datum-net-head-bracket.svg" at={[4, 43.5, 30]} size={[45, 85]} />
      <Plate tex="textures/decals/decal-datum-elevation-gauge.png" at={[16, 42.1, -34]} size={[12.75, 102.1]} />
      <Billboard tex="marker-magnetic-pole-ns-badge.png" at={[0, 11.8, 0]} size={[2, 1]} />
      <Plate tex="textures/hud-3d/marker-rotation-cw-ring.png" at={[0, 13.8, 0]} size={[5, 5]} rot={FLAT} />
      <Plate tex="textures/hud-3d/marker-wicket-angle-arc.png" at={[0, 1.6, 0]} size={[6.4, 6.4]} rot={FLAT} />
      {selectedId ? <Billboard tex="marker-pin-selected-ring.png" at={centerOf(selectedId)} size={[radiusOf(selectedId), radiusOf(selectedId)]} /> : null}
      {activeIds.slice(0, 3).map((id) => (
        <Billboard key={id} tex="marker-pin-stage-active.png" at={centerOf(id)} size={[radiusOf(id) * 0.8, radiusOf(id) * 0.8]} />
      ))}
      {warningAt ? <Billboard tex="marker-pin-warning-pulse.png" at={centerOf(warningAt)} size={[radiusOf(warningAt), radiusOf(warningAt)]} /> : null}
      {selectedId && explode && explodeFactor > 0.05 ? (
        <Plate
          tex="textures/hud-3d/marker-explode-axis-arrow.png"
          at={centerOf(selectedId)}
          size={[radiusOf(selectedId) * 2, radiusOf(selectedId) * 0.25]}
          rot={[0, 0, Math.atan2(explode[1], explode[0])]}
        />
      ) : null}
    </group>
  );
}
