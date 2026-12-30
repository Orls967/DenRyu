import type { ComponentId, SubsystemId } from '@/types/domain';

/** Base-path safe URL for anything in `public/` or (under `media/`) `docs/media/`. */
export function assetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const clean = assetPath.replace(/^\/+/, '');
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}

export type AssetKind =
  | 'image'
  | 'video'
  | 'audio'
  | 'model'
  | 'print'
  | 'pdf'
  | 'html'
  | 'data'
  | 'texture'
  | 'other';

const KIND_BY_EXT: Record<string, AssetKind> = {
  svg: 'image', png: 'image', webp: 'image', gif: 'image', ico: 'image', jpg: 'image',
  webm: 'video', mp4: 'video',
  mp3: 'audio', ogg: 'audio',
  glb: 'model', stl: 'print',
  pdf: 'pdf', html: 'html',
  json: 'data', csv: 'data', xml: 'data', gift: 'data', ipynb: 'data', vtt: 'data',
  hdr: 'texture', cube: 'texture', glsl: 'data',
};

export const extOf = (p: string) => p.slice(p.lastIndexOf('.') + 1).toLowerCase();
export const assetKind = (p: string): AssetKind => KIND_BY_EXT[extOf(p)] ?? 'other';
export const baseName = (p: string) => p.slice(p.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '');

const ACRONYMS = new Set(['ar', 'avr', 'bep', 'dc', 'em', 'gsu', 'hdri', 'hv', 'id', 'lod', 'miv', 'pbr', 'sf6', 'si', 'uv', 'wasm', '3d', '2d', 'ai', 'ansi', 'fbd', 'hud', 'ir', 'lcoe', 'rtd', 'ssot', 'pid', 'rsi', 'co2']);

/** Turns `phys-darcy-weisbach-moody-penstock` into `Darcy Weisbach Moody Penstock`. */
export function humanize(path: string, dropPrefixes = 0): string {
  return baseName(path)
    .split(/[-_]/)
    .slice(dropPrefixes)
    .map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

let indexPromise: Promise<Record<string, string[]>> | null = null;

/** Directory index of every asset; loaded on demand to keep it out of the initial bundle. */
export function loadAssetIndex(): Promise<Record<string, string[]>> {
  indexPromise ??= import('virtual:denryu-assets').then((m) => m.default);
  return indexPromise;
}

export async function listAssets(dirs: string | string[]): Promise<string[]> {
  const index = await loadAssetIndex();
  return (Array.isArray(dirs) ? dirs : [dirs]).flatMap((dir) =>
    dir.endsWith('/**')
      ? Object.entries(index)
          .filter(([k]) => k === dir.slice(0, -3) || k.startsWith(dir.slice(0, -2)))
          .flatMap(([k, files]) => files.map((f) => `${k}/${f}`))
      : (index[dir] ?? []).map((f) => (dir ? `${dir}/${f}` : f)),
  );
}

/* ------------------------------------------------------------------ */
/* Per-component and per-subsystem naming conventions                   */
/* ------------------------------------------------------------------ */

export const componentAssets = (id: ComponentId) => ({
  icon: `icons/components/icon-${id}.svg`,
  render: `images/components/${id}.webp`,
  thumb: `images/tree-thumbs/tree-${id}.webp`,
  locator: `images/locators/locator-${id}.svg`,
  elevation: `images/elevations/elev-${id}.svg`,
  eduCard: `images/edu-cards/edu-${id}.svg`,
  blueprint: `images/blueprints/blueprint-${id}.svg`,
  blueprintPrint: `images/blueprints-light/bp-light-${id}.svg`,
  construction: `images/construction/const-${id}.svg`,
  operation: `images/operation/oper-${id}.svg`,
  relations: `images/relations/rel-map-${id}.svg`,
  parameters: `images/parameters/param-${id}.svg`,
  maintenance: `images/maintenance/maint-${id}.svg`,
  popover: `images/fallback-popovers/pop-${id}.svg`,
  flashcard: `media/curriculum/flashcards/card-${id}.svg`,
  glb: `models/components/${id}.glb`,
  glbLod1: `models/components/${id}-lod1.glb`,
  glbLod2: `models/lod2/${id}-lod2.glb`,
  clay: `models/cad-clay/clay-${id}.glb`,
  xray: `models/xray-blueprints/xray-${id}.glb`,
});

/** Components that also ship a dedicated `-lod0` export. */
export const LOD0_COMPONENTS: ReadonlySet<string> = new Set([
  'comp-rotor', 'comp-runner', 'comp-runner-blades', 'comp-spiral-casing', 'comp-stator-winding', 'comp-step-up-transformer',
]);

interface SubsystemAssetSet {
  icon: string;
  cover: string;
  ribbon: string;
  orthographic: string;
  schematic: string;
  turntable: string;
  arMarker: string;
}

const sub = (id: string, ribbon: string, ortho: string, schem: string, tt: string, marker: string): SubsystemAssetSet => ({
  icon: `icons/subsystems/icon-${id}.svg`,
  cover: `images/subsystems/${id}.webp`,
  ribbon: `images/ribbons/ribbon-${ribbon}.svg`,
  orthographic: `images/orthographics/ortho-${ortho}-3view.svg`,
  schematic: `images/schematics/subsystems/schematic-${schem}.svg`,
  turntable: `media/subsystem-turntables/tt-${tt}`,
  arMarker: `images/ar-markers/marker-ar-${marker}.png`,
});

export const SUBSYSTEM_ASSETS: Record<SubsystemId, SubsystemAssetSet> = {
  'sub-reservoir-dam': sub('sub-reservoir-dam', 'sub-a-reservoir', 'sub-a-reservoir-dam', 'sub-a-reservoir-dam', 'sub-a-reservoir-dam', 'sub-a-reservoir-dam'),
  'sub-water-conveyance': sub('sub-water-conveyance', 'sub-b-conveyance', 'sub-b-conveyance', 'sub-b-conveyance', 'sub-b-conveyance', 'sub-b-conveyance'),
  'sub-turbine': sub('sub-turbine', 'sub-c-turbine', 'sub-c-turbine', 'sub-c-francis-turbine', 'sub-c-turbine', 'sub-c-francis-turbine'),
  'sub-generator': sub('sub-generator', 'sub-d-generator', 'sub-d-generator', 'sub-d-synchronous-generator', 'sub-d-generator', 'sub-d-generator'),
  'sub-electrical-transmission': sub('sub-electrical-transmission', 'sub-e-electrical', 'sub-e-electrical', 'sub-e-electrical-transmission', 'sub-e-electrical', 'sub-e-electrical-grid'),
  'sub-discharge': sub('sub-discharge', 'sub-f-discharge', 'sub-f-discharge', 'sub-f-discharge', 'sub-f-discharge', 'sub-f-discharge'),
};

const STAGE_SHORT = ['storage', 'intake', 'conveyance', 'turbine', 'shaft', 'generator', 'transformer', 'transmission', 'discharge'];

export function stageAssets(stageId: string) {
  const order = stageId.slice(6, 8);
  const rest = stageId.slice(6);
  return {
    icon: `icons/stages/icon-stage-${order}-${STAGE_SHORT[Number(order) - 1]}.svg`,
    diagram: `images/stages/${stageId}.svg`,
    bilingual: `images/stages-bilingual/stage-bilingual-${rest}.svg`,
    choreography: `data-packs/choreography/choreo-${stageId}.json`,
    loop: `media/stage-loops/loop-${stageId}`,
  };
}

/** Camera preset keys (`cam-preset-turbine-cutaway`) share one suffix across icon, preview and diagram. */
export function cameraAssets(presetKey: string) {
  const name = presetKey.replace('cam-preset-', '');
  return {
    icon: `icons/cameras/icon-cam-${name}.svg`,
    preview: `images/cameras/cam-preview-${name}.webp`,
    diagram: `images/camera-diagrams/cam-diag-${name}.svg`,
  };
}

export const SCENARIO_DETAIL: Record<string, string> = {
  'scenario-a-normal': 'a-normal',
  'scenario-b-reduced-flow': 'b-reduced-flow',
  'scenario-c-reduced-head': 'c-reduced-head',
  'scenario-d-efficiency-degradation': 'd-degraded-eff',
  'scenario-e-load-variation': 'e-high-load',
  'scenario-f-fixed-manual': 'f-fixed-manual',
};
