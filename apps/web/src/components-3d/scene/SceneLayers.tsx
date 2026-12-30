import { Suspense } from 'react';
import type * as THREE from 'three';
import { AssetModel } from '@/components-3d/scene/AssetModel';
import { CUTAWAY_MODELS, LAYER_ITEMS, PLANT_STATES } from '@/components-3d/scene/layerCatalog';
import { useSceneStore, type LayerId } from '@/stores/sceneStore';

const LABELLED = new Set<LayerId>(['hardware', 'sensors', 'tooling', 'protection', 'auxiliary', 'piping', 'siteContext']);

/** GLB dressing: environment, props, hardware, sensors, tooling and the rest of the toggleable layers. */
export function SceneLayers({
  glbPlant,
  sectionCut,
  clippingPlanes,
}: {
  glbPlant: boolean;
  sectionCut: boolean;
  clippingPlanes: THREE.Plane[];
}) {
  const layers = useSceneStore((s) => s.layers);
  const plantState = useSceneStore((s) => s.plantState);
  const cutaways = useSceneStore((s) => s.cutawayModels);
  const state = PLANT_STATES.find((p) => p.id === plantState);
  return (
    <>
      {(Object.keys(LAYER_ITEMS) as LayerId[])
        .filter((id) => layers[id])
        .flatMap((id) =>
          LAYER_ITEMS[id]!.filter((item) => glbPlant || !item.glbModesOnly).flatMap((item) => {
            const spots = !item.at ? [undefined] : Array.isArray(item.at[0]) ? (item.at as [number, number, number][]) : [item.at as [number, number, number]];
            return spots.map((at, i) => (
              <Suspense key={`${item.file}-${i}`} fallback={null}>
                <AssetModel
                  file={item.file}
                  position={at}
                  rotation={[0, item.rotY ?? 0, item.rotZ ?? 0]}
                  scale={item.scale}
                  label={LABELLED.has(id) && i === 0 ? item.label : undefined}
                  labelRange={id === 'siteContext' ? 170 : id === 'auxiliary' ? 26 : 20}
                />
              </Suspense>
            ));
          }),
        )}
      {layers.piping ? (
        <mesh position={[-1.4, 1.2, 7.6]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}>
          <cylinderGeometry args={[0.12, 0.12, 9.6, 12]} />
          <meshStandardMaterial color="#4E5E6E" metalness={0.7} roughness={0.45} />
        </mesh>
      ) : null}
      {sectionCut && cutaways
        ? CUTAWAY_MODELS.map((c) => (
            <Suspense key={c.file} fallback={null}>
              <AssetModel file={c.file} clippingPlanes={clippingPlanes} />
            </Suspense>
          ))
        : null}
      {state ? (
        <Suspense key={state.id} fallback={null}>
          <AssetModel file={state.file} position={state.at} label={state.label} dropMaterial={state.dropMaterial} />
        </Suspense>
      ) : null}
    </>
  );
}
