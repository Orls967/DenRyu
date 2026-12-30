import type { SeasonId } from '@/stores/sceneStore';

export interface SurfaceSpec {
  /** Texture set directory below `textures/`. */
  set: string;
  /** Texture repeats per metre. */
  scale: number;
  /** 0..1 blend of the texture detail over the design-token colour. */
  strength?: number;
  /** Optional extra map inside the set. */
  extra?: 'alpha' | 'anisotropy' | 'mask';
  /** 0..1 blend towards the texture's own colour (seasons, material samples). */
  trueColor?: number;
}

const s = (set: string, scale: number, strength = 1, extra?: SurfaceSpec['extra']): SurfaceSpec => ({ set, scale, strength, extra });

const CONCRETE = s('pbr/concrete-reinforced-smooth', 0.18, 0.8);
const SUBMERGED = s('pbr/concrete-wet-submerged', 0.16, 0.8);
const CAST = s('pbr/steel-cast-volute', 0.6, 0.7);
const FORGED = s('pbr/steel-forged-brushed', 0.7, 0.7);
const PENSTOCK = s('pbr/steel-penstock-coated', 0.3, 0.8);
const RUNNER = s('pbr/stainless-cnc-runner', 0.9, 0.7, 'anisotropy');
const ENAMEL = s('pbr/enamel-industrial-slate', 0.8, 0.8);
const LATTICE = s('pbr/steel-galvanized-lattice', 0.8, 0.8);
const DUCTILE = s('pbr-w6/cast-ductile-iron-flange', 0.7, 0.7);
const COPPER = s('pbr/copper-winding-coil', 1.2, 0.8);
const GLAZED = s('pbr/porcelain-insulator-glazed', 1, 0.6);
const SPANGLE = s('pbr-w5/galvanized-spangle-sheet', 0.8, 0.8);
const TREAD = s('pbr-ext/diamond-treadplate-steel', 0.9, 0.8);

/**
 * Procedural scene: component -> token colour -> texture set. Colours missing from a
 * component keep their flat finish (water, status lamps, accent bands).
 */
export const SURFACE_RULES: Record<string, Record<string, SurfaceSpec>> = {
  'comp-dam': {
    '8a939c': s('pbr-w3/concrete-dam-lift-joints', 0.06, 0.85),
    '59626b': s('pbr/concrete-dam-mass', 0.08),
    '4a535c': s('pbr/asphalt-dam-crest-road', 0.2),
    a3acb4: CONCRETE,
    '6a747d': LATTICE,
    '3a434c': s('pbr-w3/alpine-granite-abutment-rock', 0.07),
  },
  'comp-water-intake': { '5b6773': SUBMERGED },
  'comp-trash-rack': { '4e5e6e': DUCTILE, '7e8f9f': LATTICE },
  'comp-intake-gate': { '3d4e5e': PENSTOCK, '9aa8b5': FORGED, '2b3540': SPANGLE },
  'comp-spillway': {
    b3bbc2: s('pbr-w3/concrete-spillway-troweled', 0.12),
    '9aa3ab': CONCRETE,
    '3d4e5e': PENSTOCK,
    '2b3540': TREAD,
    '5b6773': SUBMERGED,
    '6d7680': SUBMERGED,
  },
  'comp-headrace': { '5a6570': s('pbr-w6/shotcrete-tunnel-lining', 0.2) },
  'comp-pressure-tunnel': { '43505c': s('pbr-w6/shotcrete-tunnel-lining', 0.2) },
  'comp-surge-tank': { '5b6773': CONCRETE, '7e8f9f': LATTICE },
  'comp-penstock': { '3d4e5e': PENSTOCK, '7e8f9f': DUCTILE, '6d7680': s('pbr/concrete-dam-mass', 0.2) },
  'comp-main-inlet-valve': { '4e5e6e': CAST, '36c5d9': s('pbr-w5/knurled-brass-valve-wheel', 0.8, 0.5) },
  'comp-spiral-casing': { '4e5e6e': CAST },
  'comp-stay-vanes': { '6a7a89': CAST },
  'comp-guide-vanes': { '7e8f9f': FORGED, '36c5d9': s('pbr-ext/bronze-trunnion-bushing', 0.8, 0.5) },
  'comp-runner': { b9c6d2: RUNNER, a4b4c3: s('pbr-ext/stainless-labyrinth-grooves', 1, 0.7), '6a7a89': FORGED },
  'comp-runner-blades': { '*': RUNNER },
  'comp-main-shaft': { '9aa8b5': FORGED, '7e8f9f': DUCTILE },
  'comp-bearings': {
    '586776': CAST,
    '9aa8b5': s('pbr-ext/babbitt-bearing-alloy', 1, 0.7),
    '4e5e6e': s('pbr-w6/babbitt-tin-bearing-alloy', 1, 0.7),
  },
  'comp-rotor': {
    '8c9ba8': FORGED,
    '6e7e8e': CAST,
    '7b8c9c': s('pbr-w6/silicon-steel-laminated-stack', 0.9, 0.8),
    '6a7b8b': s('pbr/silicon-steel-lamination', 0.9, 0.8),
    '9aa8b5': FORGED,
  },
  'comp-field-winding': { c4773b: COPPER },
  'comp-stator': { '2b3540': s('pbr/silicon-steel-lamination', 0.9), '3a4754': ENAMEL },
  'comp-stator-winding': {
    c27a3e: s('pbr-w6/copper-roebel-insulated-tape', 1.1, 0.8),
    b86b35: s('pbr/copper-vpi-taped-endturn', 1.1, 0.8),
    '8c5a2e': s('pbr-ext/nomex-mica-slot-insulation', 1.1, 0.8),
  },
  'comp-cooling-system': { '6c8ba6': SPANGLE, '2e4052': ENAMEL },
  'comp-excitation-system': {
    '9aa8b5': s('pbr-ext/carbon-graphite-brush', 1.2, 0.6),
    c4773b: s('pbr-ext/silver-plated-copper-bus', 1.2, 0.7),
    '2b3540': s('pbr-ext/acoustic-foam-liner', 1, 0.8),
    '2a3644': ENAMEL,
    '344456': s('pbr-w5/anodized-black-instrument-panel', 0.9, 0.7),
    '1b242e': s('pbr-w5/phenolic-terminal-block-brown', 1, 0.5),
  },
  'comp-generator-housing': { '5e6a76': CONCRETE, '374554': s('pbr-w3/epoxy-powerhouse-floor-coat', 0.35, 0.8) },
  'comp-generator-terminal': { '364454': ENAMEL, '2b3540': s('pbr-w5/phenolic-terminal-block-brown', 1, 0.6) },
  'comp-busbar': {
    a4b0bb: s('pbr/aluminum-brushed-busduct', 0.7),
    '6e7c89': s('pbr-w5/epoxy-insulated-copper-busbar', 0.9, 0.5),
    '4e5e6e': LATTICE,
  },
  'comp-circuit-breaker': {
    '2b3540': ENAMEL,
    '6e7c89': s('pbr-w5/braided-steel-hydraulic-hose', 1, 0.6),
    '384858': SPANGLE,
  },
  'comp-step-up-transformer': {
    '5b6773': CONCRETE,
    '3a4652': s('pbr/gravel-switchyard-mat', 0.3),
    '4a5866': ENAMEL,
    '3a4654': ENAMEL,
    b86b35: s('pbr-ext/kraft-oil-paper-insulation', 0.8, 0.7),
    '5c6b79': SPANGLE,
    '586878': s('pbr-ext/compressible-cork-wrap', 0.7, 0.4),
  },
  'comp-switchyard': {
    '34404c': s('pbr/gravel-switchyard-mat', 0.22),
    '8e9aa6': GLAZED,
    c9d3dc: s('pbr-w6/porcelain-ribbed-hv-shed', 0.9, 0.6),
    '384858': SPANGLE,
    '9aa8b5': LATTICE,
    '5c6b79': CAST,
    '9aa6b2': LATTICE,
    '2a3644': ENAMEL,
    '7d8a97': LATTICE,
  },
  'comp-transmission-line': { '9aa6b2': s('pbr/acsr-stranded-cable', 2), '3a4652': CONCRETE, '7d8a97': LATTICE, '8a97a4': LATTICE },
  'comp-electrical-grid': { '9aa6b2': s('pbr/acsr-stranded-cable', 2), '3a4652': CONCRETE, '8a97a4': LATTICE },
  'comp-draft-tube': { '586878': RUNNER, '6d7680': CONCRETE },
  'comp-draft-tube-outlet': { '6d7680': SUBMERGED, '5b6773': SUBMERGED },
  'comp-tailrace': { '333e4a': SUBMERGED },
  'comp-downstream-channel': { '1f2a35': s('pbr/riverbed-cobble-riprap', 0.09) },
  Powerhouse_Cutaway: {
    '3a4652': CONCRETE,
    '34404b': s('pbr-w6/anti-slip-diamond-treadplate', 0.4, 0.35),
    '4b5866': s('pbr/metal-grating-floor', 0.8, 1, 'alpha'),
    '56636f': LATTICE,
    f5b942: s('pbr-w3/steel-painted-safety-yellow', 0.5, 0.8),
    '2b3540': CAST,
  },
  Valley: { '26313b': s('pbr-w6/granite-bedrock-wet-fissure', 0.04, 0.9) },
  Plinth: {
    '1b242e': s('pbr/bedrock-plinth-strata', 0.05),
    '232e3a': s('pbr/bedrock-plinth-strata', 0.08),
    f5b942: s('pbr/safety-hazard-stripe', 0.4),
  },
};

/** Season and weather replace the exterior finishes named here. */
const own = (set: string, scale: number, trueColor = 0.75): SurfaceSpec => ({ set, scale, strength: 1, trueColor });

export const SEASON_RULES: Partial<Record<SeasonId, Record<string, SurfaceSpec>>> = {
  monsoon: { 'comp-dam': own('pbr-env/wet-rain-slicked-concrete', 0.07), 'comp-spillway': own('pbr-env/wet-rain-slicked-concrete', 0.1), Mat_valleyRock: own('pbr-w6/granite-bedrock-wet-fissure', 0.04) },
  'alpine-snow': { Valley: own('pbr-env/alpine-snow-dusted-granite', 0.016, 0.6), 'comp-dam': own('pbr-env/alpine-snow-dusted-granite', 0.022, 0.5), Mat_valleyRock: own('pbr-env/alpine-snow-dusted-granite', 0.016, 0.6) },
  drawdown: { Valley: own('pbr-env/dry-drawdown-silt-bed', 0.05), Mat_riverbed: own('pbr-env/dry-drawdown-silt-bed', 0.05), Mat_valleyRock: own('pbr-env/pine-forest-valley-slope', 0.04) },
  mossy: { Valley: own('pbr-env/pine-forest-valley-slope', 0.04), 'comp-dam': own('pbr-env/mossy-wet-dam-wall', 0.03, 0.6), 'comp-spillway': own('pbr-env/mossy-wet-dam-wall', 0.05, 0.6) },
  weathered: { 'comp-trash-rack': own('pbr-env/rusted-weathered-trash-rack', 0.5), 'comp-intake-gate': own('pbr-env/rusted-weathered-trash-rack', 0.4), 'comp-runner-blades': s('pbr/wear-cavitation-pitting-mask', 0.8, 1, 'mask') },
};

/** GLB material names -> texture set. */
export const GLB_RULES: Record<string, SurfaceSpec> = {
  Mat_acsrCable: s('pbr/acsr-stranded-cable', 2),
  Mat_asphaltRoad: s('pbr/asphalt-dam-crest-road', 0.2),
  Mat_babbittPad: s('pbr-w6/babbitt-tin-bearing-alloy', 1),
  Mat_bedrockPlinth: s('pbr/bedrock-plinth-strata', 0.05),
  Mat_busbarAluminum: s('pbr/aluminum-brushed-busduct', 0.7),
  Mat_castSteel: CAST,
  Mat_concreteDam: s('pbr-w3/concrete-dam-lift-joints', 0.06, 0.85),
  Mat_concreteDark: s('pbr/concrete-dam-mass', 0.1),
  Mat_concreteLight: CONCRETE,
  Mat_concreteSpillway: s('pbr-w3/concrete-spillway-troweled', 0.12),
  Mat_concreteStruct: SUBMERGED,
  Mat_coolerFin: SPANGLE,
  Mat_copperField: COPPER,
  Mat_copperInsulated: s('pbr-w6/copper-roebel-insulated-tape', 1.1),
  Mat_copperStator: s('pbr/copper-vpi-taped-endturn', 1.1),
  Mat_DelugeRed: s('pbr-w3/steel-painted-fire-red', 0.6),
  Mat_FireSafetyRed: s('pbr-w3/steel-painted-fire-red', 0.6),
  Mat_SafetyCabRed: s('pbr-w3/steel-painted-fire-red', 0.6),
  Mat_accentEnergy: s('pbr-w3/steel-painted-safety-yellow', 0.5, 0.7),
  Mat_enamelCabinet: ENAMEL,
  Mat_enamelDoor: s('pbr-w5/anodized-black-instrument-panel', 0.9, 0.7),
  Mat_flangeSteel: DUCTILE,
  Mat_forgedShaft: FORGED,
  Mat_gravelYard: s('pbr/gravel-switchyard-mat', 0.22),
  Mat_guideVaneSteel: FORGED,
  Mat_housingConcrete: CONCRETE,
  Mat_latticeSteel: LATTICE,
  Mat_penstockSteel: PENSTOCK,
  Mat_porcelainGrey: GLAZED,
  Mat_porcelainWhite: s('pbr-w6/porcelain-ribbed-hv-shed', 0.9, 0.6),
  Mat_powerhouseGrate: s('pbr-w5/fiberglass-grating-safety-green', 0.6),
  Mat_powerhouseWall: CONCRETE,
  Mat_riverbed: s('pbr/riverbed-cobble-riprap', 0.09),
  Mat_rotorLamRim: s('pbr-w6/silicon-steel-laminated-stack', 0.9),
  Mat_rotorSteel: CAST,
  Mat_runnerBand: s('pbr-ext/stainless-labyrinth-grooves', 1, 0.7),
  Mat_runnerBladeAlloy: RUNNER,
  Mat_runnerHeroBlade: RUNNER,
  Mat_runnerStainless: RUNNER,
  Mat_CavitationPitted: s('pbr/wear-cavitation-pitting-mask', 0.8, 1, 'mask'),
  Mat_statorFrame: s('trim-sheets/trim-cabinet-louvers-hinges', 0.3, 0.7),
  Mat_statorLamA: s('pbr/silicon-steel-lamination', 0.9),
  Mat_statorLamB: s('pbr/silicon-steel-lamination', 0.9),
  Mat_stayVaneSteel: CAST,
  Mat_valleyRock: s('pbr-w6/granite-bedrock-wet-fissure', 0.04),
};

/** Objects whose material would otherwise be generic. Keyed by GLB file name. */
export const GLB_FILE_RULES: Record<string, SurfaceSpec> = {
  'env-switchyard-fence-gate': s('pbr-ext/chainlink-wire-fence', 0.8, 1, 'alpha'),
  'prop-transformer-fire-deluge-ring': s('pbr-w3/steel-painted-fire-red', 0.6),
  'hw-shaft-flange-coupling-bolts': s('trim-sheets/trim-bolts-flanges-rivets', 0.5),
  'kb-pressure-relief-valve': s('trim-sheets/trim-pipes-valves-insulation', 0.5),
  'kb-expansion-bellows-joint': s('pbr-ext/elastomer-jseal-rubber', 1),
  'kb-grounding-copper-clamp': s('pbr-w3/copper-oxidized-patina-ground', 1),
  'kb-sight-glass-flow-meter': s('pbr-w3/mineral-oil-translucent-amber', 1),
  'kb-gate-valve-handwheel': s('pbr-w5/knurled-brass-valve-wheel', 1),
  'kb-concrete-anchor-plate': s('trim-sheets/trim-concrete-drainage-curbs', 0.5),
  'hw-shaft-mechanical-carbon-seal': s('pbr-w5/ceramic-alumina-white-collar', 1),
  'prop-powerhouse-spiral-access-stair': s('pbr-w6/anti-slip-diamond-treadplate', 0.8),
};
