import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { LottiePlayer } from '@/components/assets/LottiePlayer';
import { useAssetJson } from '@/components/assets/useAssets';
import { Badge, Button } from '@/components/ui/Primitives';
import { playSfx, playSonification } from '@/services/audio';
import { useProgressStore } from '@/stores/progressStore';
import { useSimulatorStore } from '@/stores/simulatorStore';
import type { SimulationInput, SimulationOutput } from '@/types/domain';

const CHALLENGES = [
  ['challenge-01-monsoon-115m-ceiling', 'Monsoon flood'],
  ['challenge-02-drought-22m-floor', 'Severe drought'],
  ['challenge-03-deep-vortex-18m3s', 'Deep part load'],
  ['challenge-04-motoring-interlock-drill', 'Zero-flow motoring'],
  ['challenge-05-cold-startup-sync', 'Cold start'],
  ['challenge-06-60hz-grid-comparison', '50 or 60 Hz'],
];
const DRILLS = [
  ['drill-01-cold-black-start-to-grid', 'Black start'],
  ['drill-02-full-load-rejection-emergency', 'Load rejection'],
  ['drill-03-dry-season-low-head-optimization', 'Dry-season head'],
  ['drill-04-trash-rack-headloss-diagnosis', 'Trash rack losses'],
  ['drill-05-cavitation-vortex-escape', 'Vortex escape'],
  ['drill-06-peak-evening-dispatch-ramp', 'Evening ramp'],
  ['drill-07-degraded-cooling-thermal-derate', 'Cooling derate'],
  ['drill-08-controlled-maintenance-shutdown', 'Maintenance stop'],
];

interface Challenge {
  title: string;
  description: string;
  input: SimulationInput;
  referenceOutput: Record<string, number | string[]>;
  learningObjectives: string[];
}
interface Drill {
  id: string;
  title: string;
  difficulty: string;
  estimatedMinutes: number;
  steps: { order: number; instruction: string }[];
}

const COMPARE: { key: string; label: string; read: (o: SimulationOutput) => number }[] = [
  { key: 'actualFlowRateM3s', label: 'Flow, m³/s', read: (o) => o.actualFlowRateM3s },
  { key: 'hydraulicPowerMW', label: 'Hydraulic power, MW', read: (o) => o.hydraulicPowerW / 1e6 },
  { key: 'turbineMechanicalPowerMW', label: 'Shaft power, MW', read: (o) => o.turbineMechanicalPowerW / 1e6 },
  { key: 'electricalGeneratedPowerMW', label: 'Generated, MW', read: (o) => o.electricalGeneratedPowerW / 1e6 },
  { key: 'deliveredElectricalPowerMW', label: 'Delivered, MW', read: (o) => o.deliveredElectricalPowerW / 1e6 },
  { key: 'overallEfficiency', label: 'Overall efficiency', read: (o) => o.overallEfficiency },
];

const pill = (on: boolean) => `rounded border px-2.5 py-1 text-xs ${on ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent' : 'border-subtle bg-canvas text-text-secondary hover:text-text-primary'}`;

function ChallengeView({ file }: { file: string }) {
  const { data, error } = useAssetJson<Challenge>(`data-packs/${file}.json`);
  const updateInput = useSimulatorStore((s) => s.updateInput);
  const input = useSimulatorStore((s) => s.input);
  const output = useSimulatorStore((s) => s.output);
  const record = useProgressStore((s) => s.record);
  const award = useProgressStore((s) => s.award);
  const [checked, setChecked] = useState(false);
  if (error) return <p className="text-xs text-status-warning">This challenge could not be loaded ({error}).</p>;
  if (!data) return null;
  const loaded = (Object.keys(data.input) as (keyof SimulationInput)[]).every((k) => input[k] === data.input[k]);
  const rows = output && checked && loaded
    ? COMPARE.map((c) => {
        const expected = data.referenceOutput[c.key] as number;
        const actual = c.read(output);
        return { ...c, expected, actual, ok: Math.abs(actual - expected) <= 1e-6 * Math.max(1, Math.abs(expected)) };
      })
    : null;
  const codes = output?.warnings.map((w) => w.code).sort().join(', ') ?? '';
  const expectedCodes = [...(data.referenceOutput.warningCodes as string[])].sort().join(', ');
  const allOk = Boolean(rows?.every((r) => r.ok) && codes === expectedCodes);
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-text-primary">{data.title}</h4>
      <p className="max-w-prose text-sm text-text-secondary">{data.description}</p>
      <ul className="list-disc space-y-1 pl-4 text-xs text-text-secondary">
        {data.learningObjectives.map((o) => <li key={o}>{o}</li>)}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="primary" onClick={() => { setChecked(false); void updateInput(data.input); }}>Load settings</Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={!loaded || !output}
          onClick={() => {
            setChecked(true);
            record('challenges', file);
            award('parity');
            playSonification('parity-pass-chime');
            playSfx('audio/scada-alarms/alarm-11-parity-check-pass-tone.ogg');
          }}
        >
          Compare with reference
        </Button>
      </div>
      {rows ? (
        <div className="overflow-x-auto rounded border border-subtle">
          <table className="w-full text-left text-xs">
            <thead className="bg-elevated text-text-secondary"><tr><th className="px-2.5 py-2">Quantity</th><th className="px-2.5 py-2">Engine</th><th className="px-2.5 py-2">Reference</th><th className="px-2.5 py-2">Match</th></tr></thead>
            <tbody className="divide-y divide-subtle/60 font-mono">
              {rows.map((r) => (
                <tr key={r.key}><td className="px-2.5 py-1.5 font-sans">{r.label}</td><td className="px-2.5 py-1.5">{r.actual.toFixed(6)}</td><td className="px-2.5 py-1.5">{r.expected.toFixed(6)}</td><td className={`px-2.5 py-1.5 ${r.ok ? 'text-status-success' : 'text-status-error'}`}>{r.ok ? 'yes' : 'no'}</td></tr>
              ))}
              <tr><td className="px-2.5 py-1.5 font-sans">Warnings</td><td className="px-2.5 py-1.5" colSpan={2}>{codes || 'none'}</td><td className={`px-2.5 py-1.5 ${codes === expectedCodes ? 'text-status-success' : 'text-status-error'}`}>{codes === expectedCodes ? 'yes' : 'no'}</td></tr>
            </tbody>
          </table>
          {allOk ? <div className="flex items-center gap-2 border-t border-subtle p-2 text-xs text-status-success"><LottiePlayer name="parity-verified-check" className="h-8 w-8" loop={false} />Every value agrees with the stored reference.</div> : null}
        </div>
      ) : null}
    </div>
  );
}

function DrillView({ file }: { file: string }) {
  const { data, error } = useAssetJson<Drill>(`data-packs/training-drills/${file}.json`);
  const record = useProgressStore((s) => s.record);
  const award = useProgressStore((s) => s.award);
  const [done, setDone] = useState(0);
  if (error) return <p className="text-xs text-status-warning">This drill could not be loaded ({error}).</p>;
  if (!data) return null;
  const finished = done >= data.steps.length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="text-sm font-semibold text-text-primary">{data.title}</h4>
        <Badge variant="neutral">{data.difficulty}</Badge>
        <span className="text-xs text-text-secondary">about {data.estimatedMinutes} min</span>
      </div>
      <ol className="space-y-1.5">
        {data.steps.map((step, i) => (
          <li key={step.order} className={`flex items-center gap-2 text-sm ${i < done ? 'text-text-secondary' : i === done ? 'text-text-primary' : 'text-text-muted'}`}>
            {i < done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-status-success" /> : <Circle className="h-4 w-4 shrink-0" />}
            {step.instruction}
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="primary"
          disabled={finished}
          onClick={() => {
            const next = done + 1;
            setDone(next);
            playSfx('audio/sfx/sfx-ui-select.ogg');
            if (next === data.steps.length) {
              record('drills', data.id);
              if (file.includes('black-start')) award('blackStart');
              playSonification('sync-phase-match');
            }
          }}
        >
          Mark step done
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setDone(0)}>Start over</Button>
        {finished ? <><LottiePlayer name="synchroscope-lock" className="h-8 w-8" loop={false} /><span className="text-xs text-status-success">Drill finished</span></> : null}
      </div>
    </div>
  );
}

export function PracticePanel() {
  const [pick, setPick] = useState<{ kind: 'challenge' | 'drill'; file: string }>({ kind: 'challenge', file: CHALLENGES[0][0] });
  const challenges = useProgressStore((s) => s.challenges);
  const drills = useProgressStore((s) => s.drills);
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h3 className="text-xs font-semibold text-text-primary">Challenges: predict, load, then compare</h3>
        <div className="flex flex-wrap gap-1.5">
          {CHALLENGES.map(([file, label]) => (
            <button key={file} type="button" aria-pressed={pick.file === file} className={pill(pick.file === file)} onClick={() => setPick({ kind: 'challenge', file })}>{label}{challenges.includes(file) ? ' ✓' : ''}</button>
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        <h3 className="text-xs font-semibold text-text-primary">Operating drills: a checklist to work through</h3>
        <div className="flex flex-wrap gap-1.5">
          {DRILLS.map(([file, label]) => (
            <button key={file} type="button" aria-pressed={pick.file === file} className={pill(pick.file === file)} onClick={() => setPick({ kind: 'drill', file })}>{label}{drills.includes(file) ? ' ✓' : ''}</button>
          ))}
        </div>
      </div>
      <div className="border-t border-subtle pt-4">
        {pick.kind === 'challenge' ? <ChallengeView key={pick.file} file={pick.file} /> : <DrillView key={pick.file} file={pick.file} />}
      </div>
    </div>
  );
}
