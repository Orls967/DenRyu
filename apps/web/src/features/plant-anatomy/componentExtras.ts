import type { ComponentId } from '@/types/domain';

interface Extras {
  parts?: string[];
  micro?: string[];
  animated?: string[];
  materials?: string[];
}

/** Sub-assemblies, micro cutaways, mechanisms and material cards per component. */
export const COMPONENT_EXTRAS: Partial<Record<ComponentId, Extras>> = {
  'comp-reservoir': { animated: ['full-plant-exploded-all-36'] },
  'comp-dam': { materials: ['mass-concrete-c35'] },
  'comp-water-intake': { materials: ['mass-concrete-c35'] },
  'comp-trash-rack': { parts: ['trash-rack-bar'], animated: ['trash-rack-rake-cycle'] },
  'comp-intake-gate': { animated: ['intake-gate-emergency-drop'] },
  'comp-spillway': { parts: ['spillway-tainter-gate'], animated: ['spillway-tainter-gate-lift'], materials: ['mass-concrete-c35'] },
  'comp-surge-tank': { animated: ['surge-tank-water-hammer-oscillation'] },
  'comp-penstock': { parts: ['penstock-flange-ring'], micro: ['penstock-expansion-gland-ring'], materials: ['astm-a516-penstock-steel'] },
  'comp-main-inlet-valve': { parts: ['miv-butterfly-disc'], micro: ['miv-inflatable-service-seal'], animated: ['miv-90deg-valve-stroke'] },
  'comp-spiral-casing': { parts: ['turbine-head-cover'], materials: ['astm-a516-penstock-steel'] },
  'comp-stay-vanes': { parts: ['stay-vane-unit'] },
  'comp-guide-vanes': { parts: ['guide-vane-unit'], micro: ['wicket-gate-shear-pin-link'], animated: ['wicket-gate-sweep-0-to-100'] },
  'comp-runner': { micro: ['labyrinth-seal-ring-pair'], animated: ['francis-runner-exploded-sequence'], materials: ['ca6nm-martensitic-runner'] },
  'comp-runner-blades': { parts: ['francis-blade-single'], animated: ['francis-runner-exploded-sequence'], materials: ['ca6nm-martensitic-runner'] },
  'comp-main-shaft': { animated: ['startup-ramp-0-to-250rpm'], materials: ['forged-42crmo4-shaft'] },
  'comp-bearings': { parts: ['tilting-pad-bearing'], micro: ['kingsbury-tilting-thrust-pad'], materials: ['babbitt-astm-b23-bearing'] },
  'comp-generator-housing': { animated: ['overhead-crane-rotor-lift'] },
  'comp-stator': { animated: ['generator-24pole-sync-rotation'], materials: ['m19-silicon-steel-core'] },
  'comp-stator-winding': { parts: ['stator-roebel-bar'], micro: ['roebel-transposed-stator-bar'], materials: ['etp-copper-roebel-bar', 'vpi-class-f-mica-epoxy'] },
  'comp-rotor': { parts: ['rotor-pole-unit'], micro: ['salient-pole-dovetail-key'], animated: ['generator-24pole-sync-rotation'], materials: ['m19-silicon-steel-core'] },
  'comp-field-winding': { parts: ['rotor-pole-unit'], micro: ['salient-pole-dovetail-key'], materials: ['etp-copper-roebel-bar'] },
  'comp-cooling-system': { parts: ['cooler-radiator-module'] },
  'comp-busbar': { materials: ['etp-copper-roebel-bar'] },
  'comp-circuit-breaker': { animated: ['circuit-breaker-sync-close'], materials: ['sf6-arc-quenching-gas'] },
  'comp-step-up-transformer': { micro: ['gsu-oltc-tap-changer-drum'], materials: ['iec-60296-transformer-oil'] },
  'comp-switchyard': { parts: ['insulator-shed-post'], animated: ['switchyard-disconnector-open'], materials: ['wet-process-porcelain', 'sf6-arc-quenching-gas'] },
  'comp-transmission-line': { parts: ['insulator-suspension-string'], materials: ['acsr-overhead-conductor'] },
  'comp-electrical-grid': { parts: ['insulator-suspension-string'] },
  'comp-draft-tube-outlet': { animated: ['stoplog-dewatering-drop'] },
};
