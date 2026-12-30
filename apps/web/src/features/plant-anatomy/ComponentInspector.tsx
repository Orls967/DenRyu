import { useState } from 'react';
import { InlineMarkdown } from '@/components/ui/InlineMarkdown';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Wrench } from 'lucide-react';
import {
  COMPONENT_MAP,
  STAGE_MAP,
  SUBSYSTEM_MAP,
  getComponentNeighbors,
} from '@/services/dataLoader';
import { assetUrl, componentAssets, SUBSYSTEM_ASSETS } from '@/assets/registry';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { AssetImage } from '@/components/assets/AssetImage';
import { FigureTabs } from '@/components/assets/FigureTabs';
import { Narration } from '@/components/assets/Narration';
import { SoundButton } from '@/components/assets/SoundButton';
import { COMPONENT_SOUNDS } from '@/features/plant-anatomy/componentSounds';
import { InspectorModels, MechanismViewer } from '@/features/plant-anatomy/InspectorModels';
import { useT } from '@/services/i18n';
import { useAnatomyStore } from '@/stores/anatomyStore';
import { Badge, Button, EmptyState, TabList } from '@/components/ui/Primitives';

type InspectorTab =
  | 'overview'
  | 'principle'
  | 'construction'
  | 'operation'
  | 'relations'
  | 'parameters'
  | 'maintenance';

const TABS: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'principle', label: 'Principle' },
  { id: 'construction', label: 'Construction' },
  { id: 'operation', label: 'Operation' },
  { id: 'relations', label: 'Relations' },
  { id: 'parameters', label: 'Parameters' },
  { id: 'maintenance', label: 'Failure & Maint.' },
];

export function ComponentInspector() {
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const selectedComponentId = useAnatomyStore((s) => s.selectedComponentId);
  const selectComponent = useAnatomyStore((s) => s.selectComponent);
  const setRunnerMode = useAnatomyStore((s) => s.setRunnerMode);

  const t = useT();
  const comp = selectedComponentId ? COMPONENT_MAP[selectedComponentId] : undefined;

  if (!comp) {
    return (
      <div className="flex h-full items-center justify-center bg-surface border-l border-subtle p-4">
        <EmptyState
          art="empty-no-component"
          title="No Component Selected"
          description="Select any of the 36 plant components from the hierarchy tree or click a mesh in the 3D scene."
          action={
            <Button variant="primary" size="sm" onClick={() => selectComponent('comp-runner', { focusCamera: true })}>
              Inspect Francis Runner
            </Button>
          }
        />
      </div>
    );
  }

  const subsystem = SUBSYSTEM_MAP[comp.subsystemId];
  const neighbors = getComponentNeighbors(comp.id);
  const art = componentAssets(comp.id);
  const subArt = SUBSYSTEM_ASSETS[comp.subsystemId];
  const primaryStage = comp.relatedStageIds[0] ? STAGE_MAP[comp.relatedStageIds[0]] : undefined;

  return (
    <div className="flex h-full flex-col bg-surface border-l border-subtle overflow-hidden">
      <div className="border-b border-subtle p-4">
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <Badge variant="cyan">
            Subsystem {subsystem?.code ?? '?'}
          </Badge>
          <span className="text-[11px] font-mono text-text-muted">{comp.id}</span>
          {comp.supportsRunnerModes ? (
            <Badge variant="energy">Hero 5-Mode</Badge>
          ) : null}
        </div>
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-text-primary">
              <AssetIcon src={art.icon} className="h-5 w-5 text-cyan-accent" />
              {comp.officialName}
            </h2>
        {comp.alternativeNames.length > 0 ? (
          <p className="mt-0.5 text-xs text-text-muted">
            Also known as: {comp.alternativeNames.join(' · ')}
          </p>
        ) : null}
            <Narration kind="component" id={comp.id} label={comp.officialName} className="mt-2" />
            {COMPONENT_SOUNDS[comp.id] ? (
              <div className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Machine sounds (synthetic)" role="group">
                {COMPONENT_SOUNDS[comp.id]?.map(([label, path]) => <SoundButton key={path} path={`audio/${path}.ogg`} label={label} />)}
              </div>
            ) : null}
          </div>
          <AssetImage src={art.render} alt={`${comp.officialName} render`} zoom eager className="!w-28 shrink-0" imgClassName="aspect-[4/3] w-full object-cover" />
        </div>
      </div>

      <TabList
        tabs={TABS.map((tab) => ({ ...tab, label: t('inspectorTabs', tab.id, tab.label), icon: `icons/tabs/icon-tab-${tab.id}.svg` }))}
        activeTab={activeTab} onChange={setActiveTab} className="px-2" />

      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm leading-relaxed text-text-secondary">
        {activeTab === 'overview' ? (
          <>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Physical Location
              </h3>
              <p className="text-text-primary"><InlineMarkdown text={comp.physicalLocation} /></p>
            </div>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Primary Purpose
              </h3>
              <p>{comp.purpose}</p>
            </div>
            <FigureTabs
              key={comp.id}
              figures={[
                { label: 'Location', src: art.locator, alt: `${comp.officialName}: location in the plant` },
                { label: 'Elevation', src: art.elevation, alt: `${comp.officialName}: elevation` },
                { label: 'Study card', src: art.eduCard, alt: `${comp.officialName}: study card` },
                { label: 'Flashcard', src: art.flashcard, alt: `${comp.officialName}: flashcard` },
              ]}
            />
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Educational Takeaway
              </h3>
              <div className="rounded-md border border-cyan-accent/30 bg-cyan-accent/5 p-3 text-text-primary">
                <InlineMarkdown text={comp.educationalExplanation} />
              </div>
            </div>
            {comp.supportsRunnerModes ? (
              <div className="rounded-md border border-energy-accent/30 bg-energy-accent/5 p-3">
                <div className="text-xs font-mono uppercase tracking-wider text-energy-accent mb-1">
                  Interactive Runner Modes Available
                </div>
                <p className="text-xs text-text-secondary mb-2">
                  Use the Francis Runner Inspection Bar above the viewport or jump directly to blade close-up mode.
                </p>
                <Button size="sm" variant="secondary" onClick={() => setRunnerMode('blade_inspection')}>
                  Open Blade Close-Up
                </Button>
              </div>
            ) : null}
          </>
        ) : null}

        {activeTab === 'principle' ? (
          <>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Engineering Principle
              </h3>
              <p><InlineMarkdown text={comp.engineeringPrinciple} /></p>
            </div>
            <FigureTabs
              key={comp.id}
              figures={[
                { label: 'Blueprint', src: art.blueprint, alt: `${comp.officialName}: blueprint` },
                { label: 'For print', src: art.blueprintPrint, alt: `${comp.officialName}: blueprint for print` },
                { label: 'Subsystem 3-view', src: subArt.orthographic, alt: `${comp.officialName}: subsystem three-view drawing` },
              ]}
            />
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Related Simulation Variables
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {comp.relatedSimulationVariables.map((v) => (
                  <span
                    key={v}
                    className="rounded border border-subtle bg-canvas px-2 py-0.5 text-xs font-mono text-cyan-accent"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : null}

        {activeTab === 'construction' ? (
          <>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Construction & Materials
              </h3>
              <p><InlineMarkdown text={comp.constructionAndMaterials} /></p>
            </div>
            <AssetImage src={art.construction} alt={`${comp.officialName}: construction layers`} zoom />
            <InspectorModels componentId={comp.id} />
            <div className="rounded border border-subtle bg-elevated/40 p-3 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-text-muted">3D Mesh Node</span>
                <span className="font-mono text-text-primary">{comp.assetRef.nodeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Bounding Radius</span>
                <span className="font-mono text-text-primary">{comp.assetRef.boundingRadiusM} m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Cutaway Transparency</span>
                <span className="font-mono text-text-primary">
                  {comp.assetRef.supportsCutawayTransparency ? 'Supported' : 'Solid'}
                </span>
              </div>
            </div>
          </>
        ) : null}

        {activeTab === 'operation' ? (
          <>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Operating Mechanism
              </h3>
              <p><InlineMarkdown text={comp.operatingMechanism} /></p>
            </div>
            <AssetImage src={art.operation} alt={`${comp.officialName}: how it operates`} zoom />
            <MechanismViewer componentId={comp.id} />
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1">
                Typical Operating Considerations
              </h3>
              <p><InlineMarkdown text={comp.typicalOperatingConsiderations} /></p>
            </div>
          </>
        ) : null}

        {activeTab === 'relations' ? (
          <div className="space-y-4">
            <AssetImage src={art.relations} alt={`${comp.officialName}: neighbouring components`} zoom />
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                Upstream Inputs ({neighbors.upstream.length})
              </h3>
              {neighbors.upstream.length === 0 ? (
                <p className="text-xs text-text-muted">Top-level source boundary in this model.</p>
              ) : (
                <div className="space-y-2">
                  {neighbors.upstream.map(({ component: source, relation }) => (
                    <div
                      key={relation.id}
                      className="rounded border border-subtle bg-elevated/40 p-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => selectComponent(source.id, { focusCamera: true })}
                          className="font-medium text-cyan-accent hover:underline text-left"
                        >
                          {source.officialName}
                        </button>
                        <RelationKind kind={relation.kind} />
                      </div>
                      <p className="text-text-secondary">{relation.description}</p>
                      <AssetImage src={`images/rel-edges/${relation.id}.svg`} alt={`Relation: ${relation.description}`} zoom />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                Downstream Outputs ({neighbors.downstream.length})
              </h3>
              {neighbors.downstream.length === 0 ? (
                <p className="text-xs text-text-muted">Terminal boundary of this plant model.</p>
              ) : (
                <div className="space-y-2">
                  {neighbors.downstream.map(({ component: target, relation }) => (
                    <div
                      key={relation.id}
                      className="rounded border border-subtle bg-elevated/40 p-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => selectComponent(target.id, { focusCamera: true })}
                          className="font-medium text-cyan-accent hover:underline text-left"
                        >
                          {target.officialName}
                        </button>
                        <RelationKind kind={relation.kind} />
                      </div>
                      <p className="text-text-secondary">{relation.description}</p>
                      <AssetImage src={`images/rel-edges/${relation.id}.svg`} alt={`Relation: ${relation.description}`} zoom />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                Linked Energy Journey Stages
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {comp.relatedStageIds.map((stId) => {
                  const st = STAGE_MAP[stId];
                  return (
                    <Link
                      key={stId}
                      to={`/journey?stage=${stId}`}
                      className="inline-flex items-center gap-1 rounded border border-subtle bg-elevated px-2.5 py-1 text-xs text-text-primary hover:border-cyan-accent hover:text-cyan-accent"
                    >
                      <Compass className="h-3 w-3" />
                      {st ? `0${st.order} · ${st.shortLabel}` : stId}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'parameters' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
                Engineering Parameters
              </h3>
              <Badge variant="neutral">Synthetic Baseline</Badge>
            </div>
            <div className="overflow-x-auto rounded border border-subtle">
              <table className="w-full text-left text-xs">
                <thead className="bg-elevated text-text-muted font-mono uppercase text-[10px]">
                  <tr>
                    <th className="px-2.5 py-2">Parameter</th>
                    <th className="px-2.5 py-2">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle/60">
                  {comp.engineeringParameters.map((param) => (
                    <tr key={param.key} className="bg-canvas/40">
                      <td className="px-2.5 py-2">
                        <div className="font-medium text-text-primary">
                          {param.label}
                          {param.symbol ? (
                            <span className="ml-1 font-mono text-cyan-accent">({param.symbol})</span>
                          ) : null}
                        </div>
                        {param.notes ? (
                          <div className="text-[11px] text-text-muted">{param.notes}</div>
                        ) : null}
                      </td>
                      <td className="px-2.5 py-2 font-mono text-text-primary">{param.valueText}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <AssetImage src={art.parameters} alt={`${comp.officialName}: parameter sheet`} zoom />
          </div>
        ) : null}

        {activeTab === 'maintenance' ? (
          <div className="space-y-4">
            <AssetImage src={art.maintenance} alt={`${comp.officialName}: failure modes and maintenance`} zoom />
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-status-warning mb-2">
                <Wrench className="h-3.5 w-3.5" />
                Potential Failure Modes
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-text-secondary">
                {comp.potentialFailureModes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-accent mb-2">
                Inspection & Maintenance Considerations
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-text-secondary">
                {comp.maintenanceConsiderations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>

      <div className="border-t border-subtle bg-elevated/40 p-3 flex flex-wrap items-center justify-between gap-2">
        {primaryStage ? (
          <Link
            to={`/journey?stage=${primaryStage.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-accent hover:underline"
          >
            <Compass className="h-3.5 w-3.5" />
            View in Stage 0{primaryStage.order}
          </Link>
        ) : (
          <span />
        )}
        <Link
          to="/simulator"
          className="inline-flex items-center gap-1 text-xs font-medium text-energy-accent hover:underline"
        >
          <Cpu className="h-3.5 w-3.5" />
          Open Simulator
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

function RelationKind({ kind }: { kind: string }) {
  const slug = kind.replace(/_/g, '-');
  return (
    <span className="group relative">
      <Badge variant="neutral">
        <AssetIcon src={`icons/relations/icon-rel-${slug}.svg`} className="mr-1 h-3 w-3" />
        {kind.replace('_', ' ')}
      </Badge>
      <span className="pointer-events-none absolute right-0 top-6 z-20 hidden w-56 rounded border border-subtle bg-surface p-1 shadow-xl group-hover:block">
        <img src={assetUrl(`images/rel-domains/domain-${slug}.svg`)} alt="" loading="lazy" className="w-full" />
      </span>
    </span>
  );
}
