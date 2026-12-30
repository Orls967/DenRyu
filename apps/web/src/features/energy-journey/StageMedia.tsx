import { useState } from 'react';
import { stageAssets } from '@/assets/registry';
import { ClipPlayer } from '@/components/assets/ClipPlayer';
import { FigureTabs } from '@/components/assets/FigureTabs';
import { LiveDiagram } from '@/components/assets/LiveDiagram';
import { LottiePlayer, type LottieName } from '@/components/assets/LottiePlayer';
import type { EnergyJourneyStage } from '@/types/domain';

const LIVE: Record<number, string[]> = {
  1: ['live-mass-conservation-loop', 'live-spillway-hydraulic-jump'],
  3: ['live-surge-tank-oscillation'],
  4: ['live-spiral-volute-swirl', 'live-euler-velocity-triangle', 'live-hill-chart-bep-tracker'],
  5: ['live-governor-droop-shift'],
  6: ['live-24pole-airgap-flux', 'live-3phase-120deg-waveforms'],
  7: ['live-transformer-11-to-132kv-flux'],
  8: ['live-breaker-sync-closure'],
};

const MOTION: Record<number, [LottieName, string]> = {
  3: ['energy-cascade-meter', 'Head turns into pressure on the way down.'],
  4: ['wicket-gate-aperture', 'Guide vanes set how much water reaches the runner.'],
  6: ['magnetic-flux-orbit', 'Rotor poles sweep their field past the stator winding.'],
  7: ['ac-3phase-sine-wave', 'Three phases, 120 degrees apart.'],
  8: ['grid-tower-spark', 'High voltage means less current and less line loss.'],
};

const FLOW_CLIP: Record<number, [string, string]> = {
  1: ['eflow-01-hydraulic-head-to-runner', 'Hydraulic head to runner'],
  2: ['eflow-01-hydraulic-head-to-runner', 'Hydraulic head to runner'],
  3: ['eflow-01-hydraulic-head-to-runner', 'Hydraulic head to runner'],
  4: ['eflow-02-mechanical-shaft-torque', 'Shaft torque'],
  5: ['eflow-02-mechanical-shaft-torque', 'Shaft torque'],
  6: ['eflow-03-electromagnetic-to-132kv', 'Generator to 132 kV'],
  7: ['eflow-03-electromagnetic-to-132kv', 'Generator to 132 kV'],
  8: ['eflow-03-electromagnetic-to-132kv', 'Generator to 132 kV'],
};

/** Diagram, bilingual card, moving diagrams and clips for one stage. */
export function StageMedia({ stage }: { stage: EnergyJourneyStage }) {
  const [clips, setClips] = useState(false);
  const art = stageAssets(stage.id);
  const live = LIVE[stage.order] ?? [];
  const flow = FLOW_CLIP[stage.order];
  return (
    <div className="space-y-3">
      <FigureTabs
        key={stage.id}
        figures={[
          { label: 'Diagram', src: art.diagram, alt: `${stage.title}: stage diagram` },
          { label: 'English + Indonesia', src: art.bilingual, alt: `${stage.title}: bilingual card` },
        ]}
      />
      {MOTION[stage.order] ? (
        <div className="flex items-center gap-2.5 text-xs text-text-secondary">
          <LottiePlayer name={MOTION[stage.order][0]} className="h-12 w-12" />
          {MOTION[stage.order][1]}
        </div>
      ) : null}
      {live.map((name) => <LiveDiagram key={name} name={name} />)}
      <button type="button" aria-expanded={clips} onClick={() => setClips((v) => !v)} className="rounded border border-subtle bg-canvas px-2.5 py-1 text-xs text-text-secondary hover:border-cyan-accent hover:text-text-primary">
        {clips ? 'Hide clips' : 'Show clips'}
      </button>
      {clips ? (
        <div className="space-y-2">
          <ClipPlayer base={art.loop} title={`${stage.title} loop`} />
          {flow ? <ClipPlayer base={`media/energy-flow-clips/${flow[0]}`} title={flow[1]} /> : null}
        </div>
      ) : null}
    </div>
  );
}
