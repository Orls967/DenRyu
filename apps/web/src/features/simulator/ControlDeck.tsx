import { VariableSymbol } from '@/components/assets/VariableSymbol';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { AssetImage } from '@/components/assets/AssetImage';
import { GuideButton } from '@/components/assets/GuideButton';
import { useT } from '@/services/i18n';
import { playSfx, uiSound } from '@/services/audio';
import { SCENARIO_PRESETS } from '@/services/dataLoader';
import { useSimulatorStore } from '@/stores/simulatorStore';
import type { EfficiencyMode, OperatingCondition } from '@/types/domain';
import { Badge, Button, Panel } from '@/components/ui/Primitives';

interface SliderControlProps {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  error?: string;
  icon: string;
  guide: string;
  validation: string;
  onChange: (value: number) => void;
}

function ParameterSliderInput({
  id,
  label,
  unit,
  value,
  min,
  max,
  step,
  error,
  icon,
  guide,
  validation,
  onChange,
}: SliderControlProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex min-w-0 items-center gap-1.5">
          <VariableSymbol name={icon} />
          <label htmlFor={id} className="font-medium text-text-primary">
            {label}
          </label>
          <GuideButton label={label} items={[{ src: `images/sim-controls/ctrl-${guide}.svg`, title: label }, { src: `images/validation/val-${validation}.svg`, title: `${label}: accepted range` }]} />
        </span>
        <div className="flex items-center gap-1">
          <input
            id={id}
            type="number"
            value={Number.isFinite(value) ? value : 0}
            step={step}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (Number.isFinite(parsed)) onChange(parsed);
            }}
            className={`w-20 rounded border bg-canvas px-1.5 py-0.5 text-right font-mono text-xs text-text-primary focus:outline-none ${
              error ? 'border-status-error text-status-error' : 'border-subtle focus:border-cyan-accent'
            }`}
          />
          <span className="w-9 font-mono text-[11px] text-text-muted">{unit}</span>
        </div>
      </div>
      <input
        aria-label={`${label} slider`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.max(min, Math.min(max, value))}
        onChange={(e) => {
          playSfx('audio/sfx/sfx-ui-slider-tick.ogg', 0.4);
          onChange(Number(e.target.value));
        }}
        onPointerUp={() => uiSound('slider-detent-notch')}
        className="h-1.5 w-full accent-[#36C5D9]"
      />
      {error ? (
        <div className="space-y-1.5">
          <p role="alert" className="text-[11px] text-status-error">
            {error}
          </p>
          <AssetImage src={`images/validation/val-${validation}.svg`} alt={`${label}: accepted range`} zoom />
        </div>
      ) : null}
    </div>
  );
}

const OPERATING_CONDITIONS: { value: OperatingCondition; label: string }[] = [
  { value: 'normal', label: 'Normal Grid-Tied' },
  { value: 'partial_load', label: 'Partial Load' },
  { value: 'high_load', label: 'High Load Dispatch' },
  { value: 'startup', label: 'Startup (Speed-No-Load)' },
  { value: 'shutdown', label: 'Controlled Shutdown' },
];

export function ControlDeck() {
  const t = useT();
  const input = useSimulatorStore((s) => s.input);
  const activeScenarioId = useSimulatorStore((s) => s.activeScenarioId);
  const isRunning = useSimulatorStore((s) => s.isRunning);
  const validationErrors = useSimulatorStore((s) => s.validationErrors);
  const workerStatus = useSimulatorStore((s) => s.workerStatus);

  const updateInput = useSimulatorStore((s) => s.updateInput);
  const applyScenario = useSimulatorStore((s) => s.applyScenario);
  const toggleRunning = useSimulatorStore((s) => s.toggleRunning);
  const stepOnce = useSimulatorStore((s) => s.stepOnce);
  const resetSimulator = useSimulatorStore((s) => s.resetSimulator);

  const readinessDisabled = workerStatus !== 'ready';

  return (
    <Panel className="p-4 space-y-5">
      <div className="flex items-center justify-between border-b border-subtle pb-3">
        <div>
          <h2 className="font-display text-sm font-semibold text-text-primary">
            Operating Controls
          </h2>
          <p className="text-[11px] text-text-muted">Executed in Rust/WASM Web Worker</p>
        </div>
        <Badge variant={activeScenarioId === 'custom' ? 'energy' : 'cyan'}>
          {activeScenarioId === 'custom'
            ? 'Custom'
            : SCENARIO_PRESETS.find((s) => s.id === activeScenarioId)?.code ?? 'Preset'}
        </Badge>
      </div>

      {/* Time-stepped Execution Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant={isRunning ? 'secondary' : 'primary'}
          disabled={readinessDisabled}
          onClick={toggleRunning}
        >
          <AssetIcon src={`icons/simulator/icon-sim-${isRunning ? 'pause' : 'play'}.svg`} />
          {isRunning ? t('controls', 'pause', 'Pause') : t('controls', 'run', 'Run')}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={readinessDisabled}
          onClick={() => void stepOnce(1.0)}
        >
          <AssetIcon src="icons/simulator/icon-sim-step-forward.svg" />
          {t('controls', 'step', 'Step +1s')}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={readinessDisabled}
          onClick={() => void resetSimulator()}
        >
          <AssetIcon src="icons/simulator/icon-sim-reset.svg" />
          {t('controls', 'reset', 'Reset')}
        </Button>
      </div>

      {/* Scenario Presets A-F */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
          Canonical Scenarios (A–F)
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {SCENARIO_PRESETS.map((preset) => {
            const active = activeScenarioId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => void applyScenario(preset.id)}
                className={`rounded border px-2 py-1.5 text-left text-xs transition-colors ${
                  active
                    ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent font-medium'
                    : 'border-subtle bg-elevated/50 text-text-secondary hover:text-text-primary'
                }`}
              >
                <AssetImage src={`images/scenarios/${preset.id}.svg`} alt="" imgClassName="mb-1 w-full h-auto rounded-sm" />
                <span className="truncate">{preset.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliders & Inputs */}
      <div className="space-y-3.5 border-t border-subtle pt-3">
        <ParameterSliderInput
          id="sim-net-head"
          icon="net-head-h"
          guide="net-head"
          validation="head-range"
          label={t('controls', 'netHead', 'Net Head (H)')}
          unit="m"
          value={input.netHeadM}
          min={0}
          max={130}
          step={0.5}
          error={validationErrors.netHeadM}
          onChange={(v) => void updateInput({ netHeadM: v })}
        />

        <ParameterSliderInput
          id="sim-flow-rate"
          icon="flow-rate-q"
          guide="flow-rate"
          validation="flow-range"
          label={t('controls', 'flow', 'Requested Flow (Q)')}
          unit="m³/s"
          value={input.requestedFlowRateM3s}
          min={0}
          max={80}
          step={0.5}
          error={validationErrors.requestedFlowRateM3s}
          onChange={(v) => void updateInput({ requestedFlowRateM3s: v })}
        />

        <ParameterSliderInput
          id="sim-guide-vane"
          icon="wicket-gate-ugv"
          guide="guide-vane"
          validation="gate-range"
          label={t('controls', 'gate', 'Guide Vane Opening')}
          unit="%"
          value={input.guideVaneOpeningPct}
          min={0}
          max={100}
          step={1}
          error={validationErrors.guideVaneOpeningPct}
          onChange={(v) => void updateInput({ guideVaneOpeningPct: v })}
        />

        <ParameterSliderInput
          id="sim-requested-load"
          icon="delivered-power-pdel"
          guide="requested-load"
          validation="load-range"
          label={t('controls', 'load', 'Requested Grid Load')}
          unit="MW"
          value={Number((input.requestedLoadW / 1_000_000).toFixed(2))}
          min={0}
          max={60}
          step={0.5}
          error={validationErrors.requestedLoadW}
          onChange={(mw) => void updateInput({ requestedLoadW: mw * 1_000_000 })}
        />

        <ParameterSliderInput
          id="sim-turbine-eff"
          icon="efficiency-eta"
          guide="turbine-eff"
          validation="efficiency-range"
          label="Turbine Peak Ref η"
          unit="—"
          value={input.turbineEfficiencyRef}
          min={0.4}
          max={0.95}
          step={0.01}
          error={validationErrors.turbineEfficiencyRef}
          onChange={(v) => void updateInput({ turbineEfficiencyRef: v })}
        />

        <ParameterSliderInput
          id="sim-generator-eff"
          icon="efficiency-eta"
          guide="generator-eff"
          validation="efficiency-range"
          label="Generator Peak Ref η"
          unit="—"
          value={input.generatorEfficiencyRef}
          min={0.6}
          max={0.99}
          step={0.005}
          error={validationErrors.generatorEfficiencyRef}
          onChange={(v) => void updateInput({ generatorEfficiencyRef: v })}
        />
      </div>

      {/* Mode & Condition Selectors */}
      <div className="space-y-3 border-t border-subtle pt-3 text-xs">
        <div className="space-y-1">
          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
            Efficiency Model
            <GuideButton label="Efficiency model" items={[{ src: 'images/sim-controls/ctrl-mode-operating-curve.svg', title: 'Operating curve' }, { src: 'images/sim-controls/ctrl-mode-fixed-manual.svg', title: 'Fixed manual' }]} />
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'operating_curve', label: 'Operating Curve' },
                { id: 'fixed_manual', label: 'Fixed Manual' },
              ] as { id: EfficiencyMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={input.efficiencyMode === opt.id}
                onClick={() => void updateInput({ efficiencyMode: opt.id })}
                className={`rounded border px-2 py-1.5 font-medium ${
                  input.efficiencyMode === opt.id
                    ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent'
                    : 'border-subtle bg-canvas text-text-secondary hover:text-text-primary'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src={`icons/simulator/icon-sim-${opt.id === 'fixed_manual' ? 'fixed' : 'curve'}-mode.svg`} />
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="sim-operating-condition"
            className="font-mono text-[11px] uppercase tracking-wider text-text-muted"
          >
            Operating Condition
          </label>
          <div className="flex items-center gap-2 text-cyan-accent">
            <AssetIcon src={`icons/conditions/icon-cond-${input.operatingCondition.replace('_', '-')}.svg`} className="h-5 w-5" />
            <GuideButton label="Operating condition" items={OPERATING_CONDITIONS.map((c) => ({ src: `images/sim-controls/ctrl-cond-${c.value.replace('_', '-')}.svg`, title: c.label }))} />
          </div>
          <select
            id="sim-operating-condition"
            value={input.operatingCondition}
            onChange={(e) =>
              void updateInput({ operatingCondition: e.target.value as OperatingCondition })
            }
            className="w-full rounded border border-subtle bg-canvas px-2.5 py-1.5 text-xs text-text-primary focus:border-cyan-accent focus:outline-none"
          >
            {OPERATING_CONDITIONS.map((cond) => (
              <option key={cond.value} value={cond.value}>
                {cond.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {validationErrors.general ? (
        <div role="alert" className="rounded border border-status-error/40 bg-status-error/10 p-2 text-xs text-status-error">
          {validationErrors.general}
          <AssetImage src="images/validation/val-nonfinite-guard.svg" alt="Which inputs are rejected" zoom className="mt-2" />
        </div>
      ) : null}
    </Panel>
  );
}
