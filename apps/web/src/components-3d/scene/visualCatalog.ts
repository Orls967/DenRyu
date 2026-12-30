import type { DiagnosticSpec } from '@/components-3d/materials/shaderMaterials';
import type { ComponentId } from '@/types/domain';
import type { RenderMode, SeasonId, WeatherId } from '@/stores/sceneStore';

export interface Option<T extends string = string> {
  id: T;
  label: string;
}

export const RENDER_MODES: Option<RenderMode>[] = [
  { id: 'standard', label: 'Interactive model' },
  { id: 'master', label: 'Plant GLB, full detail' },
  { id: 'master-lod1', label: 'Plant GLB, reduced' },
  { id: 'components', label: 'Component GLBs, full detail' },
  { id: 'components-lod1', label: 'Component GLBs, reduced' },
  { id: 'lod2', label: 'Low-poly proxies' },
  { id: 'clay', label: 'CAD clay' },
  { id: 'xray', label: 'X-ray blueprint' },
];

const envOptions = (dir: string, names: [string, string][]): Option[] => names.map(([f, label]) => ({ id: `${dir}/${f}.hdr`, label }));
export const ENVIRONMENTS: Option[] = [
  ...envOptions('env', [
    ['denryu-dark-studio-lab', 'Dark studio'],
    ['denryu-turbine-hall-interior', 'Turbine hall'],
    ['denryu-blade-inspection-studio', 'Blade inspection studio'],
    ['denryu-classroom-daylight-bright', 'Classroom daylight'],
    ['denryu-overcast-hydro-valley', 'Overcast valley'],
    ['denryu-twilight-gorge-exterior', 'Twilight gorge'],
    ['denryu-high-contrast-rim-only', 'High-contrast rim'],
  ]),
  ...envOptions('env/time-of-day', [
    ['env-tod-dawn-mist', 'Dawn mist'],
    ['env-tod-noon-alpine', 'Alpine noon'],
    ['env-tod-golden-sunset', 'Golden sunset'],
    ['env-tod-monsoon-storm', 'Monsoon storm'],
    ['env-tod-night-floodlights', 'Night floodlights'],
    ['env-tod-control-room-warm', 'Warm control room'],
  ]),
];

export const BACKDROPS: Option[] = [
  { id: 'env/skyboxes/skybox-engineering-dark-dome.webp', label: 'Engineering dome' },
  { id: 'env/skyboxes/skybox-grid-horizon-night.webp', label: 'Night grid horizon' },
  { id: 'env/skyboxes/skybox-alpine-valley-dusk.webp', label: 'Alpine valley at dusk' },
  { id: 'env/skyboxes/skybox-daylight-watershed.webp', label: 'Daylight watershed' },
  { id: 'env/time-of-day/env-tod-dawn-mist.webp', label: 'Dawn mist' },
  { id: 'env/time-of-day/env-tod-noon-alpine.webp', label: 'Alpine noon' },
  { id: 'env/time-of-day/env-tod-golden-sunset.webp', label: 'Golden sunset' },
  { id: 'env/time-of-day/env-tod-monsoon-storm.webp', label: 'Monsoon storm' },
  { id: 'env/time-of-day/env-tod-night-floodlights.webp', label: 'Night floodlights' },
  { id: 'env/time-of-day/env-tod-control-room-warm.webp', label: 'Warm control room' },
];

export const SEASONS: Option<SeasonId>[] = [
  { id: 'standard', label: 'Standard' },
  { id: 'monsoon', label: 'Rain-soaked concrete' },
  { id: 'alpine-snow', label: 'Snow-dusted' },
  { id: 'drawdown', label: 'Dry season' },
  { id: 'mossy', label: 'Mossy and forested' },
  { id: 'weathered', label: 'Weathered steel' },
];

export const WEATHERS: Option<WeatherId>[] = [
  { id: 'clear', label: 'Calm' },
  { id: 'wind', label: 'Alpine wind' },
  { id: 'river', label: 'River and birds' },
  { id: 'monsoon', label: 'Monsoon rain' },
  { id: 'thunder', label: 'Distant thunder' },
  { id: 'night', label: 'Night crickets' },
];

export const MATCAPS: Option[] = [
  { id: 'textures/matcaps/matcap-brushed-stainless-studio.png', label: 'Brushed stainless' },
  { id: 'textures/matcaps/matcap-cad-clay-studio.png', label: 'Clay' },
  { id: 'textures/matcaps/matcap-zebra-curvature-check.png', label: 'Zebra stripes' },
  { id: 'textures/matcaps/matcap-blueprint-cyan-rim.png', label: 'Blueprint rim' },
  { id: 'textures/matcaps/matcap-xray-ghost-shell.png', label: 'Ghost shell' },
  { id: 'textures/matcaps/matcap-thermal-falsecolor.png', label: 'False colour' },
];

export const COLOR_GRADES: Option[] = [
  { id: 'textures/luts/lut-dark-museum-filmic.cube', label: 'Museum film' },
  { id: 'textures/luts/lut-projector-classroom-boost.cube', label: 'Projector boost' },
  { id: 'textures/luts/lut-colorblind-deuteranopia-safe.png', label: 'Deuteranopia-safe' },
  { id: 'textures/luts/lut-colorblind-protanopia-safe.png', label: 'Protanopia-safe' },
  { id: 'textures/luts/lut-colorblind-tritanopia-safe.png', label: 'Tritanopia-safe' },
];

export interface ShaderOption extends Option {
  /** Component the effect suits when nothing is selected. */
  target: ComponentId;
  transparent?: boolean;
  screen?: boolean;
}
const sh = (file: string, label: string, target: ComponentId, extra: Partial<ShaderOption> = {}): ShaderOption => ({ id: `shaders/${file}.glsl`, label, target, ...extra });

export const SURFACE_SHADERS: ShaderOption[] = [
  sh('denryu-water-surface', 'Rippling water', 'comp-reservoir'),
  sh('w5/denryu-water-foam-shoreline', 'Shoreline foam', 'comp-reservoir'),
  sh('w6/denryu-water-refraction-snell', 'Underwater tint', 'comp-tailrace'),
  sh('w5/denryu-underwater-caustics-proj', 'Caustic light', 'comp-water-intake'),
  sh('w5/denryu-pressure-heatmap-conduit', 'Pressure by depth', 'comp-penstock'),
  sh('w5/denryu-velocity-streamline-ribbon', 'Moving flow bands', 'comp-penstock'),
  sh('denryu-energy-streamline', 'Flow chevrons', 'comp-penstock'),
  sh('denryu-cavitation-vortex', 'Cavitation vortex', 'comp-draft-tube'),
  sh('w6/denryu-vortex-rope-helical', 'Helical vortex rope', 'comp-draft-tube'),
  sh('w6/denryu-cavitation-vapor-bubbles', 'Vapour bubbles', 'comp-runner-blades'),
  sh('w5/denryu-anisotropic-brushed-runner', 'Brushed stainless', 'comp-runner'),
  sh('denryu-zebra-curvature', 'Zebra curvature check', 'comp-runner-blades'),
  sh('w5/denryu-oil-film-interference', 'Oil film', 'comp-bearings'),
  sh('denryu-em-airgap-flux', 'Air-gap flux, 24 poles', 'comp-rotor'),
  sh('w6/denryu-stator-rotating-mmf-field', 'Rotating stator field', 'comp-stator'),
  sh('w6/denryu-copper-winding-eddy-heat', 'Winding heat bands', 'comp-stator-winding'),
  sh('denryu-thermal-ir-hotspot', 'Thermal camera', 'comp-step-up-transformer'),
  sh('w5/denryu-corona-hv-discharge', 'Corona glow', 'comp-switchyard'),
  sh('w6/denryu-bloom-energy-pulse-post', 'Energy pulses', 'comp-transmission-line'),
  sh('w6/denryu-concrete-damp-seepage', 'Damp concrete', 'comp-dam'),
  sh('w5/denryu-triplanar-rock-cliff', 'Rock variation', 'comp-dam'),
  sh('w5/denryu-depth-fog-valley', 'Distance haze', 'comp-dam'),
  sh('w6/denryu-ssao-cavity-contact', 'Upward-facing light', 'comp-spiral-casing'),
  sh('w5/denryu-blue-noise-dither-post', 'Dithered flat colour', 'comp-spiral-casing'),
  sh('denryu-section-cut-cap', 'Section hatch', 'comp-dam'),
  sh('w6/denryu-section-cut-cap-hatch', 'Fine section hatch', 'comp-spiral-casing'),
  sh('w6/denryu-blueprint-sobel-edge-post', 'Blueprint dot grid', 'comp-generator-housing'),
  sh('w6/denryu-grid-plinth-fade-rad', 'Metre grid', 'comp-generator-housing'),
  sh('denryu-selection-fresnel', 'Ghost rim', 'comp-generator-housing'),
  sh('w5/denryu-fresnel-selection-outline', 'Selection rim', 'comp-spiral-casing'),
  sh('denryu-xray-blueprint-cutaway', 'X-ray shell', 'comp-generator-housing'),
  sh('w6/denryu-xray-hologram-fresnel', 'Hologram shell', 'comp-spiral-casing'),
  sh('w5/denryu-rain-streaks-screen', 'Rain on the lens', 'comp-dam', { screen: true }),
];

export interface DiagnosticOption extends Option, DiagnosticSpec {
  group: string;
  targets: ComponentId[];
  /** Colour scale shown in the legend. */
  scaleImage?: string;
  /** Legend end labels when the ramp does not run low to high. */
  scaleEnds?: [string, string];
}

const WATER_PATH: ComponentId[] = ['comp-headrace', 'comp-pressure-tunnel', 'comp-penstock', 'comp-spiral-casing', 'comp-draft-tube'];
const GEN: ComponentId[] = ['comp-stator', 'comp-stator-winding', 'comp-rotor', 'comp-field-winding'];
const ramp = (file: string, label: string, field: DiagnosticSpec['field'], targets: ComponentId[], dir = 'ramps'): DiagnosticOption => ({ id: file, label, group: 'Colour scales', kind: 'ramp', field, texture: `textures/${dir}/${file}.png`, targets, scaleImage: `textures/${dir}/${file}.png` });
const mask = (file: string, label: string, tint: string, targets: ComponentId[], scale = 0.2): DiagnosticOption => ({ id: file, label, group: 'Wear and condition', kind: 'mask', tint, scale, texture: `textures/masks/${file}.png`, targets });
const over = (file: string, label: string, targets: ComponentId[], scale = 0.2): DiagnosticOption => ({ id: file, label, group: 'Failure overlays', kind: 'overlay', scale, texture: `textures/overlays/${file}.png`, targets });
const flow = (file: string, label: string, noise: string, targets: ComponentId[], scale = 0.1): DiagnosticOption => ({ id: file, label, group: 'Flow direction', kind: 'flow', scale, noise: `textures/procedural/${noise}.png`, texture: `textures/flow-normals/${file}.png`, targets });

/** Teaching aids: colours follow simple geometric gradients, not a computed field. */
export const DIAGNOSTICS: DiagnosticOption[] = [
  ramp('ramp-pressure-blue-to-red', 'Static pressure', 'pressure', WATER_PATH),
  ramp('pressure-gradient-lut', 'Pressure, blue scale', 'pressure', WATER_PATH, 'vfx'),
  ramp('ramp-velocity-cyan-to-gold', 'Flow velocity', 'velocity', WATER_PATH),
  ramp('overlay-velocity-magnitude-1d-lut', 'Velocity, single hue', 'velocity', WATER_PATH, 'overlays'),
  ramp('ramp-elevation-bathymetry-hypsometric', 'Elevation', 'elevation', ['comp-dam', 'comp-spillway', 'comp-surge-tank']),
  ramp('ramp-thermal-ironbow-ir', 'Temperature', 'thermal', GEN),
  ramp('ramp-magnetic-flux-bipolar', 'Magnetic polarity', 'flux', GEN),
  { ...ramp('ramp-cavitation-sigma-risk', 'Cavitation risk', 'cavitation', ['comp-runner', 'comp-runner-blades']), scaleEnds: ['High risk', 'Low risk'] },
  ramp('ramp-stress-vonmises-rainbow', 'Mechanical stress', 'stress', ['comp-runner', 'comp-runner-blades', 'comp-stay-vanes']),
  ramp('ramp-efficiency-red-amber-green', 'Efficiency zone', 'radial', ['comp-runner', 'comp-runner-blades', 'comp-guide-vanes']),
  ramp('overlay-efficiency-zone-1d-lut', 'Efficiency zone, wide', 'radial', ['comp-runner', 'comp-runner-blades', 'comp-guide-vanes'], 'overlays'),
  mask('mask-cavitation-erosion-zone', 'Cavitation erosion', '#F05252', ['comp-runner', 'comp-runner-blades'], 0.6),
  mask('mask-concrete-spalling-crack', 'Concrete cracking', '#3b444d', ['comp-dam', 'comp-spillway'], 0.025),
  mask('mask-waterline-wetness-grad', 'Waterline wetness', '#24506e', ['comp-dam', 'comp-surge-tank'], 0.02),
  mask('mask-mineral-scale-crust', 'Mineral scale', '#d9d2be', ['comp-trash-rack', 'comp-water-intake', 'comp-cooling-system'], 0.25),
  mask('mask-rust-drip-vertical', 'Rust streaks', '#a4552a', ['comp-trash-rack', 'comp-intake-gate', 'comp-penstock'], 0.2),
  mask('mask-weld-heat-affected-zone', 'Weld heat-affected zone', '#7d5bd0', ['comp-penstock', 'comp-spiral-casing'], 0.25),
  mask('mask-edge-wear-metallic', 'Edge wear', '#dfe7ee', ['comp-guide-vanes', 'comp-main-inlet-valve'], 0.5),
  mask('mask-cavity-dirt-crevice', 'Dirt in crevices', '#4a3a2a', ['comp-step-up-transformer', 'comp-circuit-breaker'], 0.4),
  mask('mask-oil-film-sheen-ring', 'Oil film', '#F5B942', ['comp-bearings', 'comp-main-shaft'], 0.35),
  mask('mask-thermal-stator-hotspot', 'Stator hot spots', '#ff6a2b', ['comp-stator', 'comp-stator-winding'], 0.16),
  mask('mask-magnetic-pole-alternation', 'Pole alternation', '#36C5D9', ['comp-rotor', 'comp-field-winding'], 0.2),
  mask('mask-airflow-dust-streaks', 'Cooling air dust', '#b8a888', ['comp-cooling-system', 'comp-stator'], 0.35),
  over('overlay-bearing-oil-film-wedge', 'Bearing oil pressure', ['comp-bearings'], 0.3),
  over('overlay-biofouling-trashrack-debris', 'Trash rack fouling', ['comp-trash-rack', 'comp-water-intake'], 0.12),
  over('overlay-concrete-asr-crack-mask', 'Alkali-silica cracking', ['comp-dam'], 0.04),
  over('overlay-stator-corona-uv-glow', 'Corona in UV', ['comp-stator', 'comp-stator-winding'], 0.25),
  over('overlay-transformer-thermal-ir', 'Transformer in infrared', ['comp-step-up-transformer'], 0.15),
  flow('flowmap-reservoir-gentle', 'Reservoir drift', 'noise-perlin-fbm-512', ['comp-reservoir'], 0.012),
  flow('flowmap-intake-bellmouth-accel', 'Intake acceleration', 'noise-curl-vector-rg-512', ['comp-water-intake', 'comp-headrace']),
  flow('flowmap-spiral-volute-vortex', 'Spiral casing swirl', 'noise-perlin-fbm-512', ['comp-spiral-casing'], 0.16),
  flow('flowmap-runner-blade-cascade', 'Blade passages', 'noise-anisotropic-radial-512', ['comp-runner', 'comp-runner-blades'], 0.3),
  flow('flowmap-draft-tube-diffuser', 'Draft tube diffusion', 'noise-voronoi-worley-512', ['comp-draft-tube']),
  flow('flowmap-spillway-chute-fast', 'Spillway chute', 'noise-voronoi-worley-512', ['comp-spillway'], 0.05),
  flow('flowmap-tailrace-ripple-calm', 'Tailrace ripples', 'noise-blue-dither-256', ['comp-tailrace', 'comp-downstream-channel'], 0.05),
  flow('flowmap-airgap-em-wave', 'Air-gap field wave', 'noise-spark-corona-arc-512', ['comp-stator', 'comp-rotor'], 0.08),
];

export const VISUAL_PRESETS: { file: string; label: string; target?: ComponentId; patch: Record<string, unknown> }[] = [
  { file: 'data-packs/shaders/shader-preset-museum-dark.json', label: 'Museum dark lab', patch: { colorGrade: 'textures/luts/lut-dark-museum-filmic.cube' } },
  { file: 'data-packs/shaders/shader-preset-hydraulic-pressure.json', label: 'Hydraulic pressure', patch: { diagnostic: 'ramp-pressure-blue-to-red' } },
  { file: 'data-packs/shaders/shader-preset-cavitation-alert.json', label: 'Cavitation alert', patch: { diagnostic: 'ramp-cavitation-sigma-risk', effects: true } },
  { file: 'data-packs/shaders/shader-preset-em-flux-viz.json', label: 'Electromagnetic flux', patch: { diagnostic: 'ramp-magnetic-flux-bipolar', effects: true } },
  { file: 'data-packs/shaders/shader-preset-thermal-audit.json', label: 'Thermal audit', patch: { diagnostic: 'ramp-thermal-ironbow-ir' } },
  { file: 'data-packs/shaders/shader-preset-rainy-monsoon.json', label: 'Monsoon flood', patch: { season: 'monsoon', weather: 'monsoon', plantState: 'flood', postEffect: 'shaders/w5/denryu-rain-streaks-screen.glsl' } },
  { file: 'data-packs/shaders/shader-preset-cad-xray.json', label: 'CAD X-ray', patch: { renderMode: 'xray' } },
  { file: 'data-packs/shaders/shader-preset-wireframe-clay.json', label: 'Clay design review', patch: { renderMode: 'clay' } },
];

/** Shells that would hide the parts an analysis style is applied to. */
export function occludersOf(targets: ComponentId[]): ComponentId[] {
  const has = (...ids: ComponentId[]) => ids.some((id) => targets.includes(id));
  const out = new Set<ComponentId>();
  if (has('comp-runner', 'comp-runner-blades')) (['comp-spiral-casing', 'comp-stay-vanes', 'comp-guide-vanes'] as const).forEach((id) => out.add(id));
  if (has('comp-stay-vanes', 'comp-guide-vanes', 'comp-draft-tube')) out.add('comp-spiral-casing');
  if (has('comp-stator', 'comp-stator-winding', 'comp-rotor', 'comp-field-winding')) out.add('comp-generator-housing');
  if (has('comp-rotor', 'comp-field-winding') && !has('comp-stator')) (['comp-stator', 'comp-stator-winding'] as const).forEach((id) => out.add(id));
  return [...out].filter((id) => !targets.includes(id));
}
