import { useEffect, useMemo, useState } from 'react';
import { baseName, humanize } from '@/assets/registry';
import { AssetGallery } from '@/components/assets/AssetGallery';
import { LiveDiagram } from '@/components/assets/LiveDiagram';
import { ModelPicker } from '@/components/assets/ModelViewer';
import { SoundButton } from '@/components/assets/SoundButton';
import { fetchAssetJson, useAssetList } from '@/components/assets/useAssets';
import { Badge, Panel } from '@/components/ui/Primitives';
import { useProgressStore } from '@/stores/progressStore';

export type TopicId = 'reference' | 'physics' | 'protection' | 'failures' | 'compare' | 'sustainability' | 'accessibility';

export const LIBRARY_TOPICS: { id: TopicId; label: string }[] = [
  { id: 'reference', label: 'Reference' },
  { id: 'physics', label: 'Physics' },
  { id: 'protection', label: 'Protection' },
  { id: 'failures', label: 'Failures' },
  { id: 'compare', label: 'Compare plants' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'accessibility', label: 'Accessibility' },
];

const PHYSICS_LIVE = [
  'live-mass-conservation-loop',
  'live-spiral-volute-swirl',
  'live-euler-velocity-triangle',
  'live-surge-tank-oscillation',
  'live-spillway-hydraulic-jump',
  'live-24pole-airgap-flux',
  'live-3phase-120deg-waveforms',
  'live-transformer-11-to-132kv-flux',
];

interface PlantProfile {
  name?: string;
  turbineType: string;
  comparisonNotes?: string;
  nominalSpecs?: { ratedNetHeadM: number; ratedFlowRateM3s: number; ratedElectricalMW: number; gridFrequencyHz: number; poleCount: number; synchronousSpeedRpm: number };
  ratedNetHeadM?: number;
  ratedFlowRateM3s?: number;
  ratedMechanicalPowerW?: number;
  gridFrequencyHz?: number;
  poleCount?: number;
  synchronousSpeedRpm?: number;
}

function useProfiles(dir: string) {
  const files = useAssetList(dir);
  const [rows, setRows] = useState<{ file: string; data: PlantProfile }[]>([]);
  useEffect(() => {
    let live = true;
    void Promise.allSettled(files.map(async (file) => ({ file, data: await fetchAssetJson<PlantProfile>(file) }))).then((all) => {
      if (live) setRows(all.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : [])));
    });
    return () => {
      live = false;
    };
  }, [files]);
  return rows;
}

function ProfileTable({ dir, drop, power }: { dir: string; drop: number; power: string }) {
  const rows = useProfiles(dir);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="bg-elevated/60 text-text-secondary">
          <tr>{['Plant', 'Turbine', 'Head', 'Flow', power, 'Grid', 'Poles', 'Speed'].map((h) => <th key={h} className="whitespace-nowrap px-3 py-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-subtle/60">
          {rows.map(({ file, data }) => {
            const s = data.nominalSpecs;
            const mw = s?.ratedElectricalMW ?? (data.ratedMechanicalPowerW ?? 0) / 1e6;
            return (
              <tr key={file} className="align-top">
                <td className="min-w-[220px] px-3 py-2 text-text-primary">
                  {data.name ?? humanize(baseName(file), drop)}
                  {data.comparisonNotes ? <p className="mt-0.5 text-text-secondary">{data.comparisonNotes}</p> : null}
                </td>
                <td className="px-3 py-2">{data.turbineType.replace(/_/g, ' ')}</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{s?.ratedNetHeadM ?? data.ratedNetHeadM} m</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{s?.ratedFlowRateM3s ?? data.ratedFlowRateM3s} m³/s</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{mw} MW</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{s?.gridFrequencyHz ?? data.gridFrequencyHz} Hz</td>
                <td className="px-3 py-2 font-mono">{s?.poleCount ?? data.poleCount}</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{Number((s?.synchronousSpeedRpm ?? data.synchronousSpeedRpm ?? 0).toFixed(1))} rpm</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const Heading = ({ children }: { children: string }) => <h2 className="font-display text-lg font-semibold text-text-primary">{children}</h2>;

const LiveGrid = ({ names }: { names: string[] }) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{names.map((n) => <LiveDiagram key={n} name={n} />)}</div>
);

export function LibraryTopic({ topic, query }: { topic: TopicId; query: string }) {
  const award = useProgressStore((s) => s.award);
  useEffect(() => {
    if (topic === 'sustainability') award('sustainability');
  }, [topic, award]);
  const filter = useMemo(() => {
    const words = query.split(/\s+/).filter(Boolean);
    return (path: string) => words.every((w) => path.toLowerCase().includes(w));
  }, [query]);
  const failures = useMemo(() => (path: string) => path.includes('/failure-') && filter(path), [filter]);

  if (topic === 'physics')
    return (
      <div className="space-y-6">
        <Heading>Moving diagrams</Heading>
        <LiveGrid names={PHYSICS_LIVE} />
        <Heading>Physics cards</Heading>
        <AssetGallery dirs="images/physics-deep" dropPrefixes={1} filter={filter} />
      </div>
    );
  if (topic === 'protection')
    return (
      <div className="space-y-6">
        <p className="max-w-prose text-sm text-text-secondary">What each relay watches and why it trips. Settings are teaching values, not a protection study.</p>
        <LiveGrid names={['live-breaker-sync-closure', 'live-governor-droop-shift']} />
        <AssetGallery dirs="images/protection" dropPrefixes={2} filter={filter} />
      </div>
    );
  if (topic === 'failures')
    return (
      <div className="space-y-6">
        <p className="max-w-prose text-sm text-text-secondary">Common ways hydro equipment fails, with the signs to look for.</p>
        <AssetGallery dirs="images/library" dropPrefixes={1} filter={failures} />
        <Heading>Relations by engineering domain</Heading>
        <AssetGallery dirs="images/rel-domains" dropPrefixes={1} />
      </div>
    );
  if (topic === 'compare')
    return (
      <div className="space-y-6">
        <Badge variant="warning">Illustrative profiles, not real plant data</Badge>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel className="min-w-0 space-y-3 p-4">
            <h2 className="text-sm font-semibold text-text-primary">Turbine types in 3D</h2>
            <ModelPicker dirs="models/comparative" label="Model" dropPrefixes={1} height={320} />
          </Panel>
          <Panel className="min-w-0 space-y-3 p-4">
            <h2 className="text-sm font-semibold text-text-primary">Plant layouts in 3D</h2>
            <ModelPicker dirs="models/archetypes" label="Layout" dropPrefixes={1} height={320} />
          </Panel>
        </div>
        <Heading>Twelve case studies</Heading>
        <Panel className="overflow-hidden"><ProfileTable dir="data-packs/case-studies" drop={2} power="Electrical" /></Panel>
        <Heading>Reference variants</Heading>
        <Panel className="overflow-hidden"><ProfileTable dir="data-packs/plants" drop={2} power="Mechanical" /></Panel>
        <Heading>50 Hz and 60 Hz by ear</Heading>
        <p className="max-w-prose text-sm text-text-secondary">Core plates are pulled twice per cycle, so a transformer hums at twice the grid frequency. Synthetic sounds.</p>
        <div className="flex flex-wrap gap-2">
          <SoundButton path="audio/ambient/ambient-generator-50hz-hum.ogg" label="Generator, 50 Hz" />
          <SoundButton path="audio/ambient/ambient-generator-60hz-hum.ogg" label="Generator, 60 Hz" />
          <SoundButton path="audio/ambient/ambient-transformer-hum.ogg" label="Transformer, 100 Hz" />
          <SoundButton path="audio/ambient/ambient-transformer-120hz-hum.ogg" label="Transformer, 120 Hz" />
        </div>
        <Heading>Comparison charts</Heading>
        <AssetGallery dirs="images/hydro-compare" dropPrefixes={2} filter={filter} />
      </div>
    );
  if (topic === 'sustainability')
    return (
      <div className="space-y-6">
        <p className="max-w-prose text-sm text-text-secondary">Rivers, people, climate and money. Figures are order-of-magnitude teaching values.</p>
        <AssetGallery dirs="images/sustainability" dropPrefixes={2} filter={filter} />
      </div>
    );
  return (
    <div className="space-y-6">
      <p className="max-w-prose text-sm text-text-secondary">How the interface handles colour vision, contrast and screen readers. Settings also has a motion switch and data sounds.</p>
      <AssetGallery dirs="images/accessibility" columns="lg:grid-cols-2" />
    </div>
  );
}
