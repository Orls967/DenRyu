import type { ComponentId } from '@/types/domain';

/** Synthetic machine sounds offered in the inspector, as [label, path under audio/]. */
export const COMPONENT_SOUNDS: Partial<Record<ComponentId, [string, string][]>> = {
  'comp-spillway': [['Flood over the crest', 'sfx-plant/sfx-spillway-flood-cascade'], ['Gate hoist', 'sfx-plant/sfx-spillway-gate-hoist-motor']],
  'comp-trash-rack': [['Rack cleaning', 'sfx-plant/sfx-trash-rack-rake-scrape']],
  'comp-intake-gate': [['Gate lowering', 'sfx-plant/sfx-intake-gate-hydraulic-drop'], ['Gate seating', 'sfx/sfx-intake-gate-drop']],
  'comp-surge-tank': [['Water slosh', 'sfx-plant/sfx-surge-tank-water-slosh'], ['Slow oscillation', 'sfx/sfx-surge-tank-oscillation']],
  'comp-penstock': [['Pressure pulse', 'sfx-plant/sfx-penstock-pressure-pulse']],
  'comp-main-inlet-valve': [['Valve rotating', 'sfx-plant/sfx-miv-spherical-rotate-open'], ['Seal deflating', 'sfx-plant/sfx-miv-seal-deflate-hiss'], ['Open and close', 'sfx/sfx-miv-open-close']],
  'comp-guide-vanes': [['Servomotor', 'sfx-plant/sfx-wicket-gate-servomotor-move']],
  'comp-runner': [['Smooth at best efficiency', 'sfx-plant/sfx-francis-runner-bep-smooth-hum'], ['Part-load rumble', 'sfx-plant/sfx-francis-partload-vortex-rumble']],
  'comp-runner-blades': [['Cavitation', 'sfx-plant/sfx-cavitation-bubble-crackle']],
  'comp-draft-tube': [['Suction', 'sfx-plant/sfx-draft-tube-suction-whoosh']],
  'comp-tailrace': [['River outflow', 'sfx-plant/sfx-tailrace-river-exit-flow']],
  'comp-bearings': [['Oil pump', 'sfx-plant/sfx-thrust-bearing-oil-pump'], ['Oil lift', 'sfx/sfx-oil-lift-pump']],
  'comp-rotor': [['Crane moving the rotor', 'sfx-plant/sfx-overhead-crane-trolley-bell'], ['Crane bell', 'sfx/sfx-crane-hoist-bell']],
  'comp-stator': [['24-pole hum', 'sfx-plant/sfx-generator-24pole-50hz-hum']],
  'comp-excitation-system': [['Field flashing', 'sfx-plant/sfx-exciter-field-flash-buzz']],
  'comp-cooling-system': [['Cooling fan', 'sfx-plant/sfx-cooling-fan-air-duct']],
  'comp-step-up-transformer': [['100 Hz buzz', 'sfx-plant/sfx-gsu-transformer-100hz-buzz']],
  'comp-circuit-breaker': [['Closing in step', 'sfx-plant/sfx-breaker-52g-sync-clunk'], ['Tripping', 'sfx-plant/sfx-breaker-52g-trip-snap']],
  'comp-switchyard': [['Disconnector', 'sfx-plant/sfx-switchyard-disconnector-motor']],
  'comp-transmission-line': [['Corona', 'sfx-plant/sfx-hv-132kv-corona-crackle']],
};
