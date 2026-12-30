import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { assetUrl, LOD0_COMPONENTS } from '@/assets/registry';
import { ASSET_MANIFEST_MAP } from '@/components-3d/loaders/plantModelLoader';
import { COMPONENT_BOUNDS } from '@/components-3d/scene/componentBounds';
import { COMPONENTS, COMPONENT_MAP } from '@/services/dataLoader';
import type { RenderMode } from '@/stores/sceneStore';
import type { ComponentId } from '@/types/domain';

export interface GlbPlantProps {
  mode: Exclude<RenderMode, 'standard'>;
  explodeFactor: number;
  hiddenIds: Record<string, boolean>;
  isolatedId: ComponentId | null;
  selectedId: ComponentId | null;
  hoveredId: ComponentId | null;
  highlightedIds: ComponentId[];
  transparentIds: ComponentId[];
  showLabels: boolean;
  clippingPlanes: THREE.Plane[];
  onSelect?: (id: ComponentId) => void;
  onHover?: (id: ComponentId | null) => void;
}

type Prepared = { object: THREE.Object3D; materials: THREE.MeshStandardMaterial[]; base: { opacity: number; transparent: boolean; depthWrite: boolean }[] };

function prepare(source: THREE.Object3D): Prepared {
  const object = source.clone(true);
  const seen = new Map<THREE.Material, THREE.MeshStandardMaterial>();
  object.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const src = mesh.material as THREE.MeshStandardMaterial;
    let copy = seen.get(src);
    if (!copy) {
      copy = src.clone();
      seen.set(src, copy);
    }
    mesh.material = copy;
  });
  const materials = [...seen.values()];
  return { object, materials, base: materials.map((m) => ({ opacity: m.opacity, transparent: m.transparent, depthWrite: m.depthWrite })) };
}

function GlbComponent({ id, source, fit, ...p }: Omit<GlbPlantProps, 'mode'> & { id: ComponentId; source: THREE.Object3D; fit?: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const { object, materials, base } = useMemo(() => prepare(source), [source]);
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  /** LOD2 proxies are authored around their own origin: stretch them onto the component bounds. */
  const placement = useMemo(() => {
    if (!fit) return { position: [0, 0, 0] as const, scale: [1, 1, 1] as const };
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const [min, max] = COMPONENT_BOUNDS[id];
    const scale = [0, 1, 2].map((i) => (max[i] - min[i]) / Math.max(0.01, size.getComponent(i))) as [number, number, number];
    const position = [0, 1, 2].map((i) => (min[i] + max[i]) / 2 - center.getComponent(i) * scale[i]) as [number, number, number];
    return { position, scale };
  }, [fit, object, id]);

  const { selectedId, hoveredId, isolatedId, clippingPlanes } = p;
  const highlighted = p.highlightedIds.includes(id);
  const ghosted = p.transparentIds.includes(id);
  const dimmed = Boolean(isolatedId && isolatedId !== id);
  useEffect(() => {
    const active = selectedId === id || hoveredId === id;
    const emissive = active ? '#36C5D9' : highlighted ? '#F5B942' : null;
    materials.forEach((m, i) => {
      m.clippingPlanes = clippingPlanes;
      if (m.emissive) {
        const own = (m.userData.ownEmissive ??= { color: m.emissive.getHex(), intensity: m.emissiveIntensity });
        m.emissive.set(emissive ?? own.color);
        m.emissiveIntensity = emissive ? (selectedId === id ? 0.4 : 0.22) : own.intensity;
      }
      const cap = dimmed ? 0.06 : ghosted ? 0.22 : 1;
      m.opacity = Math.min(base[i].opacity, cap);
      const transparent = base[i].transparent || cap < 1;
      if (m.transparent !== transparent) m.needsUpdate = true;
      m.transparent = transparent;
      m.depthWrite = cap < 1 ? false : base[i].depthWrite;
    });
  }, [materials, base, selectedId, hoveredId, highlighted, ghosted, dimmed, clippingPlanes, id]);

  const explode = ASSET_MANIFEST_MAP[id]?.explodeVector ?? [0, 0, 0];
  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = Math.min(1, delta * 9);
    g.position.x = THREE.MathUtils.lerp(g.position.x, explode[0] * p.explodeFactor, t);
    g.position.y = THREE.MathUtils.lerp(g.position.y, explode[1] * p.explodeFactor, t);
    g.position.z = THREE.MathUtils.lerp(g.position.z, explode[2] * p.explodeFactor, t);
  });

  const [min, max] = COMPONENT_BOUNDS[id];
  const selected = selectedId === id;
  return (
    <group
      ref={ref}
      userData={{ componentId: id }}
      visible={!p.hiddenIds[id]}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (!dimmed && e.delta <= 5) p.onSelect?.(id);
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        if (dimmed) return;
        document.body.style.cursor = 'pointer';
        p.onHover?.(id);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        p.onHover?.(null);
      }}
    >
      <group position={placement.position} scale={placement.scale}>
        <primitive object={object} />
      </group>
      {(p.showLabels || selected) && !p.hiddenIds[id] && !dimmed ? (
        <Html center position={[(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2]} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[10px] ${selected ? 'border-cyan-accent bg-canvas/95 text-cyan-accent' : 'border-subtle bg-surface/90 text-text-primary'}`}>
            {COMPONENT_MAP[id].officialName}
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function MasterPlant({ lod1, ...p }: Omit<GlbPlantProps, 'mode'> & { lod1: boolean }) {
  const { scene } = useGLTF(assetUrl(lod1 ? 'models/denryu-unit-01-lod1.glb' : 'models/denryu-unit-01.glb'));
  const nodes = useMemo(() => {
    scene.updateMatrixWorld(true);
    const found: { id: ComponentId; node: THREE.Object3D }[] = [];
    scene.traverse((o) => {
      const id = o.userData.componentId as ComponentId | undefined;
      if (!id || !(id in COMPONENT_MAP) || found.some((f) => f.id === id)) return;
      const holder = new THREE.Group();
      const node = o.clone(true);
      node.applyMatrix4(o.parent ? o.parent.matrixWorld : new THREE.Matrix4());
      holder.add(node);
      found.push({ id, node: holder });
    });
    return found;
  }, [scene]);
  return (
    <>
      {nodes.map(({ id, node }) => (
        <GlbComponent key={id} id={id} source={node} {...p} />
      ))}
    </>
  );
}

function FilePlant({ id, file, fit, ...p }: Omit<GlbPlantProps, 'mode'> & { id: ComponentId; file: string; fit?: boolean }) {
  const { scene } = useGLTF(assetUrl(file));
  return <GlbComponent id={id} source={scene} fit={fit} {...p} />;
}

const FILE_FOR: Record<string, (id: ComponentId) => string> = {
  components: (id) => `models/components/${id}${LOD0_COMPONENTS.has(id) ? '-lod0' : ''}.glb`,
  'components-lod1': (id) => `models/components/${id}-lod1.glb`,
  lod2: (id) => `models/lod2/${id}-lod2.glb`,
  clay: (id) => `models/cad-clay/clay-${id}.glb`,
  xray: (id) => `models/xray-blueprints/xray-${id}.glb`,
};

/** Draws the plant from the exported GLBs instead of the procedural meshes. */
export function GlbPlant({ mode, ...p }: GlbPlantProps) {
  if (mode === 'master' || mode === 'master-lod1') {
    return (
      <Suspense fallback={null}>
        <MasterPlant key={mode} lod1={mode === 'master-lod1'} {...p} />
      </Suspense>
    );
  }
  return (
    <>
      {COMPONENTS.map(({ id }) => (
        <Suspense key={`${mode}-${id}`} fallback={null}>
          <FilePlant id={id} file={FILE_FOR[mode](id)} fit={mode === 'lod2'} {...p} />
        </Suspense>
      ))}
    </>
  );
}
