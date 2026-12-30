import type { LayerId } from '@/stores/sceneStore';
import type { ComponentId } from '@/types/domain';

type V3 = [number, number, number];
export interface LayerItem {
  file: string;
  label: string;
  /** Omitted when the GLB is already modelled in plant coordinates. */
  at?: V3 | V3[];
  rotY?: number;
  rotZ?: number;
  scale?: number;
  /** Items that would duplicate the procedural hall and plinth show only with GLB plant models. */
  glbModesOnly?: boolean;
}

const FLOOR = 8.05;
const YARD = 6.2;
const GROUND = -7.95;
const PIT = 1.2;

/** Placement of every scene-dressing GLB, in metres (+X downstream, +Y up). */
export const LAYER_ITEMS: Partial<Record<LayerId, LayerItem[]>> = {
  environment: [
    { file: 'environment/env-valley-gorge-terrain', label: 'Valley gorge', glbModesOnly: true },
    { file: 'environment/env-dam-crest-furniture', label: 'Dam crest furniture' },
    { file: 'environment/env-tailrace-riprap-banks', label: 'Riprap banks' },
    { file: 'environment/env-switchyard-fence-gate', label: 'Switchyard fence' },
    { file: 'environment/env-horizon-substation-silhouette', label: 'Grid substation' },
    { file: 'environment/env-oil-lift-pump-skid', label: 'Oil lift pump skid' },
    { file: 'environment/env-stoplog-gantry-monorail', label: 'Stoplog gantry' },
    { file: 'environment/env-powerhouse-aux-panels', label: 'Auxiliary panels' },
    { file: 'environment/env-museum-plinth', label: 'Plinth', glbModesOnly: true },
    { file: 'environment/env-yard-terrace-wall', label: 'Yard terrace', glbModesOnly: true },
    { file: 'environment/env-powerhouse-shell', label: 'Powerhouse shell', glbModesOnly: true },
    { file: 'environment/env-powerhouse-floor-deck', label: 'Generator floor', glbModesOnly: true },
    { file: 'environment/env-powerhouse-steel-frame', label: 'Steel frame', glbModesOnly: true },
    { file: 'environment/env-overhead-bridge-crane', label: 'Bridge crane', glbModesOnly: true },
  ],
  props: [
    { file: 'props/prop-engineer-scale-silhouette', label: 'Engineer, 1.8 m', at: [[7.2, FLOOR, 5.4], [-29.5, 92, 8], [18.6, YARD, -8.9]] },
    { file: 'props/prop-highbay-led-industrial-luminaire', label: 'High-bay light', at: [[-4, 17.6, -5], [-4, 17.6, 5], [8.5, 17.6, -5], [8.5, 17.6, 5]] },
    { file: 'props/prop-safety-handrail-modular-2m', label: 'Handrail', at: [[7, FLOOR, 9.4], [9, FLOOR, 9.4], [11, FLOOR, 9.4]] },
    { file: 'props/prop-maintenance-laydown-runner-stand', label: 'Runner laydown stand', at: [9.2, FLOOR + 0.4, 6.8] },
    { file: 'props/prop-mobile-oil-purifier-cart', label: 'Oil purifier', at: [11, FLOOR, 2.4] },
    { file: 'props/prop-emergency-eyewash-fire-cabinet', label: 'Eyewash and fire cabinet', at: [-7.9, FLOOR, -9.1] },
    { file: 'props/prop-cable-tray-ladder-rack', label: 'Cable tray', at: [[-3, 12.4, -9.1], [1, 12.4, -9.1], [5, 12.4, -9.1]] },
    { file: 'props/prop-powerhouse-spiral-access-stair', label: 'Access stair', at: [11.5, 0.4, 0.8] },
    { file: 'props/prop-dam-crest-guardrail-lamp', label: 'Crest lamp', at: [[-26.2, 92, -30], [-26.2, 92, -50], [-26.2, 92, 40]] },
    { file: 'props/prop-transformer-fire-deluge-ring', label: 'Fire deluge ring', at: [14.5, 8.4, -11.5] },
  ],
  hardware: [
    { file: 'hardware/hw-buchholz-gas-relay-conservator', label: 'Buchholz relay and conservator', at: [14.5, 13.3, -11.5] },
    { file: 'hardware/hw-generator-slip-ring-brush-assembly', label: 'Slip rings and brushes', at: [0, 12.5, 0] },
    { file: 'hardware/hw-intake-hoist-house-winch', label: 'Intake gate winch', at: [-28.5, 92.3, -11.5] },
    { file: 'hardware/hw-penstock-anchor-saddle-block', label: 'Penstock anchor saddle', at: [-10.2, 31, 0], rotZ: 0.153 },
    { file: 'hardware/hw-penstock-manhole-air-valve', label: 'Penstock manhole and air valve', at: [-10.9, 47, 0], rotZ: -1.42 },
    { file: 'hardware/hw-shaft-flange-coupling-bolts', label: 'Shaft coupling bolts', at: [0, 3.5, 0] },
    { file: 'hardware/hw-shaft-mechanical-carbon-seal', label: 'Shaft carbon seal', at: [0, 1.7, 0] },
    { file: 'hardware/hw-spillway-tainter-trunnion-hoist', label: 'Tainter gate trunnion', at: [-25, 88.5, 19] },
    { file: 'hardware/hw-switchyard-ct-oil-head', label: 'Current transformer', at: [20.4, YARD + 0.2, -15.9] },
    { file: 'hardware/hw-switchyard-sf6-live-tank-breaker', label: 'SF6 live-tank breaker', at: [23, YARD + 0.9, -15.9] },
    { file: 'hardware/hw-switchyard-surge-arrester-counter', label: 'Surge arrester and counter', at: [25.4, YARD + 0.2, -15.9] },
    { file: 'hardware/hw-wicket-gate-shear-pin-linkage', label: 'Shear pin linkage', at: [2.3, 1.5, 0.6] },
  ],
  auxiliary: [
    { file: 'aux-systems/aux-governor-hpu-servomotors', label: 'Governor HPU and servomotors' },
    { file: 'aux-systems/aux-control-room-scada-console', label: 'Control room console' },
    { file: 'aux-systems/aux-cooling-water-strainer-pumps', label: 'Cooling water pumps' },
    { file: 'aux-systems/aux-draft-tube-stoplog-gates', label: 'Draft tube stoplogs' },
    { file: 'aux-systems/aux-elevation-datum-pillars', label: 'Elevation datum' },
    { file: 'aux-systems/aux-generator-co2-fire-bank', label: 'CO₂ fire bank' },
    { file: 'aux-systems/aux-neutral-grounding-cubicle', label: 'Neutral grounding cubicle' },
    { file: 'aux-systems/aux-switchyard-earthing-switch', label: 'Earthing switch' },
    { file: 'aux-systems/aux-trash-rack-cleaning-machine', label: 'Trash rack cleaner' },
    { file: 'aux-systems/aux-cavitation-vortex-rope', label: 'Part-load vortex rope' },
  ],
  piping: [
    { file: 'kitbash/kb-gate-valve-handwheel', label: 'Gate valve', at: [-6.2, PIT, 7.6] },
    { file: 'kitbash/kb-swing-check-valve', label: 'Swing check valve', at: [-4.8, PIT, 7.6] },
    { file: 'kitbash/kb-tee-junction-manifold', label: 'Tee manifold', at: [-3.4, PIT, 7.6] },
    { file: 'kitbash/kb-expansion-bellows-joint', label: 'Expansion bellows', at: [-2, PIT, 7.6] },
    { file: 'kitbash/kb-sight-glass-flow-meter', label: 'Sight-glass flow meter', at: [-0.6, PIT, 7.6] },
    { file: 'kitbash/kb-butterfly-bypass-valve', label: 'Butterfly bypass valve', at: [0.8, PIT, 7.6] },
    { file: 'kitbash/kb-pressure-relief-valve', label: 'Pressure relief valve', at: [2.2, PIT, 7.6] },
    { file: 'kitbash/kb-flanged-90deg-elbow', label: 'Flanged 90° elbow', at: [3.4, PIT, 7.6] },
    { file: 'kitbash/kb-ibeam-pipe-bracket', label: 'I-beam pipe bracket', at: [[-5.5, PIT - 0.75, 7.6], [1.5, PIT - 0.75, 7.6]] },
    { file: 'kitbash/kb-concrete-anchor-plate', label: 'Anchor plate', at: [5, PIT - 0.8, 7.6] },
    { file: 'kitbash/kb-cable-gland-junction-box', label: 'Junction box', at: [6, PIT + 0.4, 7.6] },
    { file: 'kitbash/kb-grounding-copper-clamp', label: 'Grounding clamp', at: [6.8, PIT, 7.6], scale: 2 },
  ],
  sensors: [
    { file: 'sensors/sens-acoustic-cavitation-hydrophone', label: 'Cavitation hydrophone', at: [1.6, -2.6, 0], scale: 2 },
    { file: 'sensors/sens-airgap-flux-hall-sensor', label: 'Air-gap flux sensor', at: [2.5, 10.7, 0], scale: 2 },
    { file: 'sensors/sens-headwater-radar-level-gauge', label: 'Headwater radar gauge', at: [-34.2, 92.4, 2], scale: 3 },
    { file: 'sensors/sens-optical-tachometer-250rpm', label: 'Optical tachometer', at: [0.9, 12.2, 0], scale: 2 },
    { file: 'sensors/sens-piezometer-pressure-transmitter', label: 'Pressure transmitter', at: [-4.8, 2.6, 0], scale: 2 },
    { file: 'sensors/sens-proximity-shaft-vibration-probe', label: 'Shaft vibration probe', at: [0.85, 6, 0], scale: 2 },
    { file: 'sensors/sens-rtd-stator-temperature-probe', label: 'Stator RTD', at: [2.9, 11.1, 0.8], scale: 2 },
    { file: 'sensors/sens-ultrasonic-flow-transducer', label: 'Ultrasonic flow meter', at: [-7.6, 24, 0], rotZ: -1.42, scale: 2 },
  ],
  tooling: [
    { file: 'tooling/tool-rotor-spider-lifting-beam', label: 'Rotor lifting beam', at: [3.5, 14.2, 0] },
    { file: 'tooling/tool-laser-shaft-alignment-rig', label: 'Laser shaft alignment', at: [0, 12.2, 0] },
    { file: 'tooling/tool-generator-airgap-feeler-jig', label: 'Air-gap feeler jig', at: [5.4, FLOOR, 3.2] },
    { file: 'tooling/tool-hydraulic-shaft-bolt-tensioner', label: 'Bolt tensioner', at: [6, FLOOR + 1, 7.6] },
    { file: 'tooling/tool-francis-blade-borescope-camera', label: 'Borescope camera', at: [10.4, FLOOR + 0.2, 4.4] },
    { file: 'tooling/tool-transformer-dga-oil-sampling-kit', label: 'Oil sampling kit', at: [18.8, YARD + 0.1, -10] },
    { file: 'tooling/tool-sf6-gas-recovery-service-cart', label: 'SF6 recovery cart', at: [19.4, YARD, -13] },
    { file: 'tooling/tool-stoplog-grapple-lifting-beam', label: 'Stoplog lifting beam', at: [13.4, 1.2, 0], rotY: Math.PI / 2 },
    { file: 'tooling/tool-ultrasonic-penstock-thickness-rig', label: 'Penstock thickness rig', at: [-6.4, 17, 0], rotZ: -1.42 },
    { file: 'tooling/tool-wicket-gate-torque-multiplier', label: 'Torque multiplier', at: [-2.6, 1.6, 0.8] },
  ],
  siteContext: [
    { file: 'site-context/site-access-road-service-bridge', label: 'Service bridge', at: [72, -2, 2], rotY: Math.PI / 2 },
    { file: 'site-context/site-canyon-rockfall-catch-net', label: 'Rockfall net', at: [20, GROUND, -58] },
    { file: 'site-context/site-ecological-fish-ladder', label: 'Fish ladder', at: [40, -1.4, 16.5] },
    { file: 'site-context/site-hydromet-rainfall-station', label: 'Hydromet station', at: [-29.5, 92, -40] },
    { file: 'site-context/site-service-yard-helipad', label: 'Helipad', at: [55, GROUND, 45] },
    { file: 'site-context/site-switchyard-control-building', label: 'Control building', at: [84, YARD, -14.8] },
    { file: 'site-context/site-tailrace-staff-gauge-pier', label: 'Staff gauge pier', at: [36, -5.4, 12] },
    { file: 'site-context/site-upstream-sediment-check-weir', label: 'Sediment check weir', at: [-94, -5.5, 0] },
  ],
  protection: [
    { file: 'protection-3d/prot-differential-relay-87g-cabinet', label: '87G differential relay', at: [-6.6, FLOOR, -8.9] },
    { file: 'protection-3d/prot-governor-pid-cabinet-console', label: 'Governor PID console', at: [-5.2, FLOOR, -8.9] },
    { file: 'protection-3d/prot-excitation-thyristor-bridge', label: 'Excitation thyristor bridge', at: [-3.4, FLOOR, -8.9] },
    { file: 'protection-3d/prot-synchrocheck-relay-25-panel', label: 'Synchrocheck relay 25', at: [-1.7, FLOOR, -8.9] },
    { file: 'protection-3d/prot-dc-battery-bank-110v-rack', label: '110 V DC battery bank', at: [0.4, FLOOR, -9] },
    { file: 'protection-3d/prot-diesel-blackstart-genset', label: 'Black-start genset', at: [9.6, FLOOR, 8.2] },
    { file: 'protection-3d/prot-buchholz-gas-relay-assembly', label: 'Buchholz relay', at: [13.4, 12.2, -11.5] },
    { file: 'protection-3d/prot-current-transformer-ct-132kv', label: 'CT 132 kV', at: [21, YARD, -8] },
    { file: 'protection-3d/prot-voltage-transformer-cvt-132kv', label: 'CVT 132 kV', at: [24, YARD, -8] },
    { file: 'protection-3d/prot-surge-arrester-132kv-column', label: 'Surge arrester 132 kV', at: [27, YARD, -8] },
  ],
};

/** Closed components swap to these opened-up models while the section cut is active. */
export const CUTAWAY_MODELS: { file: string; hides: string }[] = [
  { file: 'cutaways/cutaway-dam-internal-gallery', hides: 'comp-dam' },
  { file: 'cutaways/cutaway-draft-tube-elbow', hides: 'comp-draft-tube' },
  { file: 'cutaways/cutaway-generator-barrel-closed-360', hides: 'comp-generator-housing' },
  { file: 'cutaways/cutaway-gsu-transformer-tank', hides: 'comp-step-up-transformer' },
  { file: 'cutaways/cutaway-miv-spherical-body', hides: 'comp-main-inlet-valve' },
  { file: 'cutaways/cutaway-penstock-wall-section', hides: 'comp-penstock' },
  { file: 'cutaways/cutaway-spiral-casing-180', hides: 'comp-spiral-casing' },
  { file: 'cutaways/cutaway-surge-tank-riser', hides: 'comp-surge-tank' },
];

export interface PlantStateItem {
  id: string;
  label: string;
  file: string;
  at?: V3;
  hides?: ComponentId[];
  /** Material to skip when part of the export does not sit on the plant geometry. */
  dropMaterial?: string;
  camera: string;
}

export const PLANT_STATES: PlantStateItem[] = [
  { id: 'cavitation', label: 'Cavitation-damaged runner', file: 'states/state-runner-cavitation-damaged', hides: ['comp-runner-blades', 'comp-runner', 'comp-spiral-casing', 'comp-stay-vanes', 'comp-guide-vanes'], camera: 'cam-preset-blade-inspection' },
  { id: 'drawdown', label: 'Reservoir drawn down', file: 'states/state-reservoir-drawdown-55m', hides: ['comp-reservoir'], camera: 'cam-preset-dam-overview' },
  { id: 'flood', label: 'Spillway in flood', file: 'states/state-reservoir-flood-spillway-overflow', dropMaterial: 'Mat_waterTailrace', camera: 'cam-preset-full-plant' },
  { id: 'clogged-rack', label: 'Trash rack clogged', file: 'states/state-trash-rack-clogged-debris', hides: ['comp-trash-rack'], camera: 'cam-preset-intake-submerged' },
  { id: 'breaker-open', label: 'Breaker tripped open', file: 'states/state-breaker-open-trip-arc-shield', at: [8.6, 9.5, -6.4], hides: ['comp-circuit-breaker'], camera: 'cam-preset-transformer-bay' },
  { id: 'dewatered', label: 'Draft tube dewatered', file: 'states/state-stoplog-dewatered-draft-tube', camera: 'cam-preset-tailrace-exit' },
];
