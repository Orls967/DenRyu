import { AssetIcon } from '@/components/assets/AssetIcon';
import { AssetImage } from '@/components/assets/AssetImage';
import { CameraPicker } from '@/features/plant-anatomy/CameraPicker';
import { uiSound } from '@/services/audio';
import { COMPONENT_MAP } from '@/services/dataLoader';
import { useAnatomyStore } from '@/stores/anatomyStore';
import type { RunnerInspectionMode } from '@/types/domain';
import { Button } from '@/components/ui/Primitives';

const RUNNER_MODES: { id: RunnerInspectionMode; label: string; shortHint: string; icon: string; card: string }[] = [
  { id: 'normal', label: 'Normal', shortHint: 'Assembled Francis runner & volute', icon: 'normal', card: 'normal' },
  { id: 'exploded', label: 'Exploded Assembly', shortHint: 'Axial separation of crown, blades, band & cone', icon: 'exploded', card: 'exploded' },
  { id: 'cross_section', label: 'Cross-Section', shortHint: 'Transparent spiral shell revealing internal vane geometry', icon: 'cross-section', card: 'cross-section' },
  { id: 'blade_inspection', label: 'Blade Close-Up', shortHint: 'Highlight radial inlet-to-axial outlet double curvature', icon: 'blade-closeup', card: 'blade-inspection' },
  { id: 'water_flow', label: 'Flow Path', shortHint: 'Animated tangential-to-axial hydraulic streamlines', icon: 'water-flow', card: 'water-flow' },
];

export function AnatomyToolbar() {
  const selectedComponentId = useAnatomyStore((s) => s.selectedComponentId);
  const isolatedComponentId = useAnatomyStore((s) => s.isolatedComponentId);
  const explodeFactor = useAnatomyStore((s) => s.explodeFactor);
  const sectionCut = useAnatomyStore((s) => s.sectionCut);
  const showLabels = useAnatomyStore((s) => s.showLabels);
  const runnerMode = useAnatomyStore((s) => s.runnerMode);

  const setExplodeFactor = useAnatomyStore((s) => s.setExplodeFactor);
  const setSectionCut = useAnatomyStore((s) => s.setSectionCut);
  const toggleIsolateSelected = useAnatomyStore((s) => s.toggleIsolateSelected);
  const setShowLabels = useAnatomyStore((s) => s.setShowLabels);
  const setRunnerMode = useAnatomyStore((s) => s.setRunnerMode);
  const resetAnatomyView = useAnatomyStore((s) => s.resetAnatomyView);

  const selectedComp = selectedComponentId ? COMPONENT_MAP[selectedComponentId] : null;
  const showRunnerBar = Boolean(selectedComp?.supportsRunnerModes);

  return (
    <div className="space-y-2">
      <div className="relative z-20 flex flex-wrap items-center gap-2 rounded-md border border-subtle bg-surface px-3 py-2">
        <CameraPicker />

        <div className="flex items-center gap-2 border-l border-subtle pl-2">
          <AssetIcon src="icons/toolbar/icon-tool-explode.svg" className="h-3.5 w-3.5 text-text-muted" />
          <label htmlFor="anatomy-explode-slider" className="text-[11px] font-mono text-text-secondary">
            Explode {Math.round(explodeFactor * 100)}%
          </label>
          <input
            id="anatomy-explode-slider"
            type="range"
            min={0}
            max={100}
            value={Math.round(explodeFactor * 100)}
            onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
            onPointerUp={() => uiSound(explodeFactor > 0.05 ? 'explode-expand-whoosh' : 'explode-collapse-whoosh')}
            className="h-1.5 w-20 accent-[#36C5D9]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-l border-subtle pl-2">
          <Button
            size="sm"
            variant={sectionCut.enabled ? 'primary' : 'secondary'}
            aria-pressed={sectionCut.enabled}
            onClick={() => setSectionCut({ enabled: !sectionCut.enabled })}
          >
            <AssetIcon src="icons/toolbar/icon-tool-section-cut.svg" className="h-3.5 w-3.5" />
            Section Cut
          </Button>
          {sectionCut.enabled ? (
            <>
              {(['x', 'y', 'z'] as const).map((axis) => (
                <button
                  key={axis}
                  type="button"
                  onClick={() => setSectionCut({ axis })}
                  aria-label={`Cut along ${axis} axis`}
                  aria-pressed={sectionCut.axis === axis}
                  className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-mono uppercase border ${
                    sectionCut.axis === axis
                      ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent'
                      : 'border-subtle bg-canvas text-text-secondary'
                  }`}
                >
                  <AssetIcon src={`icons/toolbar/icon-tool-axis-${axis}.svg`} />
                  {axis}
                </button>
              ))}
              <input
                aria-label="Section cut offset"
                type="range"
                min={0}
                max={100}
                value={sectionCut.positionPct}
                onChange={(e) => setSectionCut({ positionPct: Number(e.target.value) })}
                className="h-1.5 w-20 accent-[#36C5D9]"
              />
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5 border-l border-subtle pl-2">
          <Button
            size="sm"
            variant={isolatedComponentId ? 'primary' : 'secondary'}
            aria-pressed={Boolean(isolatedComponentId)}
            disabled={!selectedComponentId && !isolatedComponentId}
            onClick={toggleIsolateSelected}
          >
            <AssetIcon src={`icons/toolbar/icon-tool-${isolatedComponentId ? 'visible-eye' : 'isolate'}.svg`} />
            {isolatedComponentId ? 'Show All' : 'Isolate'}
          </Button>

          <Button
            size="sm"
            variant={showLabels ? 'primary' : 'secondary'}
            aria-pressed={showLabels}
            onClick={() => setShowLabels(!showLabels)}
          >
            <AssetIcon src={`icons/toolbar/icon-tool-labels-${showLabels ? 'on' : 'off'}.svg`} />
            Labels
          </Button>

          <Button size="sm" variant="ghost" onClick={resetAnatomyView} title="Reset anatomy view">
            <AssetIcon src="icons/toolbar/icon-tool-reset-view.svg" className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {showRunnerBar ? (
        <div
          role="region"
          aria-label="Francis Runner Inspection Modes"
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-energy-accent/40 bg-surface/95 px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <AssetImage
              src={`images/runner-modes/runner-mode-${RUNNER_MODES.find((m) => m.id === runnerMode)?.card ?? 'normal'}.svg`}
              alt={`Runner mode card: ${RUNNER_MODES.find((m) => m.id === runnerMode)?.label ?? 'Normal'}`}
              zoom
              className="!w-16 shrink-0"
            />
            <span className="text-[11px] font-mono uppercase tracking-wider text-energy-accent">
              Francis Runner Inspection
            </span>
            <span className="hidden text-xs text-text-muted sm:inline">
              {RUNNER_MODES.find((m) => m.id === runnerMode)?.shortHint}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {RUNNER_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-pressed={runnerMode === mode.id}
                onClick={() => {
                  uiSound('tab-switch-click');
                  setRunnerMode(mode.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors border ${
                  runnerMode === mode.id
                    ? 'border-energy-accent bg-energy-accent/20 text-energy-accent'
                    : 'border-subtle bg-elevated/70 text-text-secondary hover:text-text-primary'
                }`}
              >
                <AssetIcon src={`icons/runner-modes/icon-mode-${mode.icon}.svg`} />
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
