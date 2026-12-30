import { useState } from 'react';
import { assetUrl } from '@/assets/registry';
import { AssetImage } from '@/components/assets/AssetImage';
import { FigureTabs } from '@/components/assets/FigureTabs';
import { Badge, Button } from '@/components/ui/Primitives';
import { playSfx } from '@/services/audio';
import type { SimulationOutput, WarningCode } from '@/types/domain';

interface Window16 {
  file: string;
  label: string;
  code?: WarningCode;
  tone: string;
}

/** Five windows follow the engine's warning codes; the model has no signal for the others. */
const WINDOWS: Window16[] = [
  { file: 'cavitation-vortex-rope', label: 'Cavitation zone', code: 'DEEP_PART_LOAD_CAVITATION_RISK', tone: 'scada-alarms/alarm-04-part-load-vortex-caution' },
  { file: 'headwater-flood-alert', label: 'Flood head', code: 'HIGH_HEAD_STRUCTURAL_LIMIT', tone: 'alarms/alm-priority-high-critical' },
  { file: 'penstock-low-pressure', label: 'Penstock low pressure', code: 'LOW_HEAD_OPERATING_LIMIT', tone: 'scada-alarms/alarm-03-low-head-advisory' },
  { file: 'ansi-32-reverse-power', label: 'Reverse power', code: 'ZERO_FLOW_MOTORING_RISK', tone: 'scada-alarms/alarm-10-reverse-power-motoring' },
  { file: 'sync-check-25-ready', label: 'Synchronising', code: 'STARTUP_UNSYNCHRONIZED', tone: 'scada-alarms/alarm-01-sync-ready-chime' },
  { file: 'overspeed-140-trip', label: 'Overspeed', tone: 'scada-alarms/alarm-07-overspeed-urgent-siren' },
  { file: 'ansi-87g-gen-diff', label: 'Generator differential', tone: 'alarms/alm-priority-esd-trip-klaxon' },
  { file: 'ansi-87t-xfmr-diff', label: 'Transformer differential', tone: 'alarms/alm-priority-med-warning' },
  { file: 'buchholz-gas-trip', label: 'Buchholz gas', tone: 'scada-alarms/alarm-09-buchholz-gas-trip-horn' },
  { file: 'exciter-field-loss', label: 'Loss of field', tone: 'alarms/alm-priority-med-warning' },
  { file: 'gov-oil-pressure-low', label: 'Governor oil', tone: 'alarms/alm-priority-low-advisory' },
  { file: 'miv-fail-to-close', label: 'Inlet valve', tone: 'alarms/alm-turbine-overspeed-chirp' },
  { file: 'sf6-gas-low-pressure', label: 'SF₆ gas', tone: 'alarms/alm-sync-breaker-slam-heavy' },
  { file: 'stator-winding-hot', label: 'Stator winding', tone: 'alarms/alm-co2-fire-pre-discharge' },
  { file: 'tailwater-high-level', label: 'Tailwater level', tone: 'alarms/alm-priority-low-advisory' },
  { file: 'thrust-bearing-high-temp', label: 'Thrust bearing', tone: 'scada-alarms/alarm-08-bearing-overtemp-warning' },
];

const MIMICS = [
  ['hmi-01-unit-overview-mimic', 'Unit overview'],
  ['hmi-02-hydraulic-governor-mimic', 'Governor'],
  ['hmi-03-generator-avr-thermal-mimic', 'Generator and AVR'],
  ['hmi-04-switchyard-132kv-bus-mimic', '132 kV bus'],
  ['hmi-05-alarm-annunciator-16window', 'Alarm panel'],
  ['hmi-06-startup-sync-sequence-checklist', 'Start sequence'],
];

const SOPS = [
  ['sop-01-cold-startup-to-sync', 'Cold start'],
  ['sop-02-normal-load-dispatch-ramp', 'Load ramp'],
  ['sop-03-planned-normal-shutdown', 'Planned shutdown'],
  ['sop-04-emergency-esd-load-rejection', 'Load rejection'],
  ['sop-05-black-start-island-mode', 'Black start'],
  ['sop-06-draft-tube-dewatering-loto', 'Dewatering'],
  ['sop-07-flood-spillway-gate-routing', 'Flood routing'],
  ['sop-08-transformer-buchholz-trip-response', 'Buchholz trip'],
];

/** Teaching version of a control room: live alarm windows, example screens and procedures. */
export function ControlRoom({ output }: { output: SimulationOutput }) {
  const [lampTest, setLampTest] = useState(false);
  const [acknowledged, setAcknowledged] = useState<string[]>([]);
  const active = new Set<string>(output.warnings.map((w) => w.code));
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
        <Badge variant="warning">Illustration, not real SCADA</Badge>
        <span>The first five alarm windows follow the simulator. The model has no signal for the rest; use the lamp test to light them.</span>
      </div>

      <section className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-text-primary">Alarm windows</h3>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setAcknowledged(WINDOWS.filter((w) => w.code && active.has(w.code)).map((w) => w.file));
                playSfx('audio/alarms/alm-acknowledge-beep.ogg');
                playSfx('audio/scada-alarms/alarm-12-alarm-acknowledge-silence.ogg');
              }}
            >
              Acknowledge
            </Button>
            <Button size="sm" variant={lampTest ? 'primary' : 'secondary'} aria-pressed={lampTest} onClick={() => setLampTest((v) => !v)}>Lamp test</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {WINDOWS.map((w) => {
            const on = Boolean(w.code && active.has(w.code));
            const lit = on || lampTest;
            return (
              <button
                key={w.file}
                type="button"
                aria-label={`${w.label}: ${on ? 'active' : lampTest ? 'lamp test' : 'clear'}. Hear its tone`}
                onClick={() => playSfx(`audio/${w.tone}.ogg`)}
                className={`rounded transition-opacity ${lit ? 'opacity-100' : 'opacity-25 grayscale'} ${on && !acknowledged.includes(w.file) ? 'animate-pulse motion-reduce:animate-none' : ''}`}
              >
                <img src={assetUrl(`images/annunciators/ann-${w.file}.svg`)} alt="" loading="lazy" className="w-full" />
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-text-primary">Example operator screens</h3>
        <p className="text-xs text-text-secondary">Drawn at the scenario A operating point; the values printed on them do not change.</p>
        <FigureTabs figures={MIMICS.map(([f, label]) => ({ label, src: `images/scada/${f}.svg`, alt: `${label} screen` }))} />
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-text-primary">Operating procedures</h3>
        <FigureTabs figures={SOPS.map(([f, label]) => ({ label, src: `images/sop/${f}.svg`, alt: `${label} procedure` }))} />
      </section>
      <AssetImage src="images/sim-charts-guide/chart-guide-05-six-kpi-strip.svg" alt="How to read the six headline values" zoom className="max-w-xl" />
    </div>
  );
}
