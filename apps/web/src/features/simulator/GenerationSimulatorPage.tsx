import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Cpu, Info } from 'lucide-react';
import { PlantScene } from '@/components-3d/PlantScene';
import { assetUrl } from '@/assets/registry';
import { VariableSymbol } from '@/components/assets/VariableSymbol';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { AssetImage } from '@/components/assets/AssetImage';
import { GuideButton } from '@/components/assets/GuideButton';
import { LottiePlayer } from '@/components/assets/LottiePlayer';
import { ControlRoom } from '@/features/simulator/ControlRoom';
import { LiveGauges } from '@/features/simulator/LiveGauges';
import { PracticePanel } from '@/features/simulator/PracticePanel';
import { ScenarioPanel } from '@/features/simulator/ScenarioPanel';
import { SimulatorAudio } from '@/features/simulator/SimulatorAudio';
import { WARNING_ASSETS } from '@/features/simulator/warningAssets';
import { WebGLBoundary } from '@/components/WebGLBoundary';
import { Badge, LoadingState, Panel, SectionHeader, TabList } from '@/components/ui/Primitives';
import { ControlDeck } from '@/features/simulator/ControlDeck';
import { SimulationCharts } from '@/features/simulator/SimulationCharts';
import { COMPONENT_MAP } from '@/services/dataLoader';
import {
  formatEfficiencyPct,
  formatEnergyMWh,
  formatFlowM3s,
  formatPowerMW,
  formatRpm,
  formatTorqueMNm,
} from '@/services/formatters';
import { useSimulatorStore } from '@/stores/simulatorStore';

type WorkTab = 'gauges' | 'scenario' | 'control-room' | 'practice';
const WORK_TABS: { id: WorkTab; label: string }[] = [
  { id: 'gauges', label: 'Gauges' },
  { id: 'scenario', label: 'Scenario' },
  { id: 'control-room', label: 'Control room' },
  { id: 'practice', label: 'Practice' },
];

function KpiLabel({ icon, label, guides }: { icon: string; label: string; guides: string[] }) {
  return (
    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-text-muted">
      <VariableSymbol name={icon} />
      <span className="flex-1 truncate">{label}</span>
      <GuideButton label={label} items={guides.map((g) => ({ src: `images/chart-guides/${g}.svg`, title: label }))} />
    </div>
  );
}

export function GenerationSimulatorPage() {
  const [workTab, setWorkTab] = useState<WorkTab>('gauges');
  const [openWarning, setOpenWarning] = useState<string | null>(null);
  const input = useSimulatorStore((s) => s.input);
  const output = useSimulatorStore((s) => s.output);
  const efficiencyCurve = useSimulatorStore((s) => s.efficiencyCurve);
  const history = useSimulatorStore((s) => s.history);
  const isRunning = useSimulatorStore((s) => s.isRunning);
  const workerStatus = useSimulatorStore((s) => s.workerStatus);
  const workerError = useSimulatorStore((s) => s.workerError);

  const initSimulator = useSimulatorStore((s) => s.initSimulator);
  const stepOnce = useSimulatorStore((s) => s.stepOnce);

  useEffect(() => {
    void initSimulator();
  }, [initSimulator]);

  useEffect(() => {
    if (!isRunning || workerStatus !== 'ready') return;
    const timer = window.setInterval(() => {
      void stepOnce(0.5);
    }, 500);
    return () => window.clearInterval(timer);
  }, [isRunning, workerStatus, stepOnce]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 space-y-5">
      <SimulatorAudio />
      <SectionHeader
        eyebrow="Rust/WASM Deterministic Physics Engine"
        title="Hydroelectric Power Generation Simulator"
        description="Explore how net hydraulic head, wicket gate opening, flow rate, Francis efficiency curves, and grid load dispatch interact across energy conversion stages."
        right={
          <div className="flex items-center gap-2">
            <Badge variant="energy">Synthetic Educational Model</Badge>
            <Badge variant={workerStatus === 'ready' ? 'success' : workerStatus === 'error' ? 'error' : 'neutral'}>
              <AssetIcon src="icons/simulator/icon-sim-wasm-ready.svg" className="mr-1 h-3 w-3" />
              WASM Worker: {workerStatus}
            </Badge>
          </div>
        }
      />

      <div className="rounded-md border border-energy-accent/35 bg-energy-accent/10 px-4 py-2.5 text-xs text-text-secondary flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 text-energy-accent mt-0.5" />
        <span>
          <strong className="text-energy-accent font-mono uppercase mr-1.5">
            Synthetic Educational Model:
          </strong>
          Outputs reflect smooth steady-state and quasi-static Francis unit equations computed client-side in Rust/WASM (`denryu-engine`). Not SCADA plant telemetry or CFD analysis.
        </span>
      </div>

      {workerStatus === 'error' ? (
        <Panel className="p-6 border-status-error/50 bg-status-error/10 text-sm text-status-error">
          <img src={assetUrl('images/ui/state-wasm-init-fault.svg')} alt="" className="mb-3 w-full max-w-md" />
          WASM Simulation Engine failed to initialize: {workerError}
        </Panel>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-[330px_minmax(0,1fr)] gap-5 items-start">
        {/* Left Control Deck (sticks beside the charts on wide screens) */}
        <div className="lg:sticky lg:top-[4.5rem] lg:max-h-[calc(100vh-5.5rem)] lg:overflow-y-auto">
          <ControlDeck />
        </div>

        {/* Right Telemetry + Paired 3D Cutaway + Charts */}
        <div className="space-y-5">
          {!output ? (
            <Panel className="p-10">
              <div className="flex justify-center gap-3"><LottiePlayer name="wasm-engine-boot" className="h-14 w-14" /><LottiePlayer name="francis-runner-loader" className="h-14 w-14" /></div>
              <LoadingState message="Initializing Rust/WASM Hydroelectric Simulation Worker..." />
            </Panel>
          ) : (
            <>
              {/* Live KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
                <Panel className="p-3">
                  <KpiLabel icon="hydraulic-power-ph" label="Hydraulic Input" guides={['kpi-guide-hydraulic-input']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-water-accent">
                    {formatPowerMW(output.hydraulicPowerW)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    Q = {formatFlowM3s(output.actualFlowRateM3s)}
                  </div>
                </Panel>

                <Panel className="p-3">
                  <KpiLabel icon="mech-power-pm" label="Shaft Mech." guides={['kpi-guide-shaft-mechanical', 'kpi-guide-conversion-losses']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-cyan-accent">
                    {formatPowerMW(output.turbineMechanicalPowerW)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    η_t = {formatEfficiencyPct(output.turbineEfficiency)}
                  </div>
                </Panel>

                <Panel className="p-3">
                  <KpiLabel icon="elec-power-pe" label="Elec. Generated" guides={['kpi-guide-electrical-generated']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-energy-accent">
                    {formatPowerMW(output.electricalGeneratedPowerW)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    η_g = {formatEfficiencyPct(output.generatorEfficiency)}
                  </div>
                </Panel>

                <Panel className="p-3">
                  <KpiLabel icon="delivered-power-pdel" label="Grid Delivered" guides={['kpi-guide-grid-delivered', 'kpi-guide-reserve-vs-deficit']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-status-success">
                    {formatPowerMW(output.deliveredElectricalPowerW)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    Overall {formatEfficiencyPct(output.overallEfficiency)}
                  </div>
                </Panel>

                <Panel className="p-3">
                  <KpiLabel icon="shaft-torque-t" label="Torque & Speed" guides={['kpi-guide-torque-and-speed']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-text-primary">
                    {formatTorqueMNm(output.turbineTorqueNm)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    {formatRpm(output.rotationalSpeedRpm)}
                  </div>
                </Panel>

                <Panel className="p-3">
                  <KpiLabel icon="cumulative-energy-mwh" label="Cum. Delivered" guides={['kpi-guide-cumulative-energy']} />
                  <div className="mt-1 font-mono text-lg font-semibold text-text-primary">
                    {formatEnergyMWh(output.cumulativeDeliveredEnergyJ)}
                  </div>
                  <div className="text-[11px] font-mono text-text-secondary">
                    t = {output.timestampSimS.toFixed(1)} s
                  </div>
                </Panel>
              </div>

              {/* Warnings Strip */}
              {output.warnings.length > 0 ? (
                <div className="space-y-2" aria-label="Operating warnings">
                  {output.warnings.map((w) => {
                    const color =
                      w.severity === 'error'
                        ? 'border-status-error/50 bg-status-error/10 text-status-error'
                        : w.severity === 'warning'
                          ? 'border-status-warning/50 bg-status-warning/10 text-status-warning'
                          : 'border-cyan-accent/40 bg-cyan-accent/10 text-cyan-accent';
                    return (
                      <div
                        key={w.code}
                        className={`rounded-md border px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 ${color}`}
                      >
                        <div className="flex items-start gap-2">
                          {WARNING_ASSETS[w.code] ? <AssetIcon src={`icons/warnings/icon-warn-${WARNING_ASSETS[w.code].icon}.svg`} className="mt-0.5 h-4 w-4" /> : <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />}
                          <div>
                            <span className="font-mono font-semibold mr-1.5">[{w.code}]</span>
                            <span className="text-text-primary">{w.message}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {w.affectedComponents.slice(0, 3).map((cid) => (
                            <Link
                              key={cid}
                              to={`/anatomy?component=${cid}`}
                              className="rounded border border-subtle bg-surface px-2 py-0.5 text-[11px] text-text-primary hover:border-cyan-accent"
                            >
                              {COMPONENT_MAP[cid]?.officialName ?? cid}
                            </Link>
                          ))}
                          {WARNING_ASSETS[w.code] ? (
                            <button type="button" aria-expanded={openWarning === w.code} onClick={() => setOpenWarning(openWarning === w.code ? null : w.code)} className="rounded border border-subtle bg-surface px-2 py-0.5 text-[11px] text-text-primary hover:border-cyan-accent">
                              {openWarning === w.code ? 'Hide cause and action' : 'Cause and action'}
                            </button>
                          ) : null}
                        </div>
                        {openWarning === w.code ? <AssetImage src={`images/warnings-cards/warn-card-${WARNING_ASSETS[w.code].card}.svg`} alt={`${w.code}: cause and recommended action`} zoom className="max-w-xl" /> : null}
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {/* Paired 3D Turbine-Generator Cutaway */}
              <Panel className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-subtle px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2 font-medium text-text-primary">
                    <Cpu className="h-4 w-4 text-cyan-accent" />
                    {isRunning ? <LottiePlayer name="water-flow-pulse" className="h-5 w-5" /> : null}
                    {output.flowRatioToBep > 0 && output.flowRatioToBep < 0.45 ? <LottiePlayer name="cavitation-bubble-alert" className="h-5 w-5" label="Cavitation risk" /> : null}
                    Synchronized 3D Cutaway (Live Gate Angle, Flow & Rotor Speed)
                  </div>
                  <Link to="/insights" className="text-cyan-accent hover:underline font-medium">
                    Analyze Operating Point in Insights →
                  </Link>
                </div>
                <div className="h-[300px] sm:h-[340px] w-full bg-canvas">
                  <WebGLBoundary selectedComponentId="comp-runner">
                    <PlantScene
                      cameraPresetKey="cam-preset-turbine-cutaway"
                      transparentIds={['comp-spiral-casing']}
                      highlightedIds={['comp-guide-vanes', 'comp-runner', 'comp-rotor']}
                      flowMode="turbine"
                      guideVaneOpeningPct={input.guideVaneOpeningPct}
                      flowRateM3s={output.actualFlowRateM3s}
                      angularSpeedRadS={output.angularSpeedRadS}
                      electricalPowerW={output.electricalGeneratedPowerW}
                    />
                  </WebGLBoundary>
                </div>
              </Panel>

              <Panel className="overflow-hidden">
                <TabList tabs={WORK_TABS} activeTab={workTab} onChange={setWorkTab} className="px-2" />
                <div className="p-4">
                  {workTab === 'gauges' ? <LiveGauges input={input} output={output} /> : null}
                  {workTab === 'scenario' ? <ScenarioPanel /> : null}
                  {workTab === 'control-room' ? <ControlRoom output={output} /> : null}
                  {workTab === 'practice' ? <PracticePanel /> : null}
                </div>
              </Panel>

              {/* 2x2 Recharts Grid */}
              <SimulationCharts
                output={output}
                efficiencyCurve={efficiencyCurve}
                history={history}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
