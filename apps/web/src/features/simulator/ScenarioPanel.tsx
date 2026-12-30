import { useState } from 'react';
import { SCENARIO_DETAIL } from '@/assets/registry';
import { ClipPlayer } from '@/components/assets/ClipPlayer';
import { FigureTabs } from '@/components/assets/FigureTabs';
import { Narration } from '@/components/assets/Narration';
import { SCENARIO_PRESETS } from '@/services/dataLoader';
import { useSimulatorStore } from '@/stores/simulatorStore';

/** Explains the loaded scenario; custom settings keep showing the last one. */
export function ScenarioPanel() {
  const active = useSimulatorStore((s) => s.activeScenarioId);
  const [picked, setPicked] = useState<string | null>(null);
  const id = picked ?? (active === 'custom' ? SCENARIO_PRESETS[0].id : active);
  const scenario = SCENARIO_PRESETS.find((s) => s.id === id) ?? SCENARIO_PRESETS[0];
  const slug = SCENARIO_DETAIL[scenario.id];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs text-text-secondary">
          Scenario
          <select value={scenario.id} onChange={(e) => setPicked(e.target.value)} className="rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary">
            {SCENARIO_PRESETS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <Narration kind="scenario" id={scenario.id} label={scenario.name} />
      </div>
      <p className="max-w-prose text-sm text-text-secondary">{scenario.summary}</p>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <FigureTabs
          key={scenario.id}
          figures={[
            { label: 'Detail', src: `images/scenarios-detail/detail-scenario-${slug}.svg`, alt: `${scenario.name}: detail` },
            { label: 'Summary', src: `images/scenarios/${scenario.id}.svg`, alt: `${scenario.name}: summary` },
          ]}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <ClipPlayer base={`media/scenario-loops/loop-scenario-${slug}`} title={`${scenario.name}, schematic`} />
          <ClipPlayer base={`media/sim-3d-demos/sim3d-scenario-${slug}`} title={`${scenario.name}, in 3D`} />
        </div>
      </div>
    </div>
  );
}
