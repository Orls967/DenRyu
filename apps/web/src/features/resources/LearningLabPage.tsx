import { useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { assetUrl, humanize } from '@/assets/registry';
import { AssetGallery } from '@/components/assets/AssetGallery';
import { ModelPicker } from '@/components/assets/ModelViewer';
import { useAssetList } from '@/components/assets/useAssets';
import { Badge, SectionHeader, TabList } from '@/components/ui/Primitives';
import { ArViewer } from '@/features/resources/ArViewer';
import { MaterialLibrary } from '@/features/resources/MaterialLibrary';
import { QuizPanel } from '@/features/resources/QuizPanel';

type SectionId = 'tools' | 'quiz' | 'curriculum' | 'models' | 'video' | 'data' | 'materials' | 'press';

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'tools', label: 'Calculators' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'models', label: 'Print and AR' },
  { id: 'video', label: 'Video' },
  { id: 'data', label: 'Data and code' },
  { id: 'materials', label: 'Materials' },
  { id: 'press', label: 'Press kit' },
];

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary">{title}</h2>
        {note ? <p className="mt-1 max-w-prose text-sm text-text-secondary">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** One gallery with a folder picker, so long lists stay on one screen. */
function FolderGallery({ folders, columns }: { folders: { dir: string | string[]; label: string; drop?: number }[]; columns?: string }) {
  const [index, setIndex] = useState(0);
  const folder = folders[index];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Collection">
        {folders.map((f, i) => (
          <button key={f.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`rounded border px-2.5 py-1 text-xs ${i === index ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent' : 'border-subtle bg-canvas text-text-secondary hover:text-text-primary'}`}>
            {f.label}
          </button>
        ))}
      </div>
      <AssetGallery key={folder.label} dirs={folder.dir} dropPrefixes={folder.drop ?? 0} columns={columns} />
    </div>
  );
}

function Tools() {
  const files = useAssetList(['media/interactive-widgets', 'media/interactive-widgets-pro']).filter((f) => f.endsWith('.html'));
  const [picked, setPicked] = useState<string | null>(null);
  const current = picked ?? files[0];
  if (!current) return null;
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
      <label className="block text-xs text-text-secondary lg:hidden">
        Tool
        <select value={current} onChange={(e) => setPicked(e.target.value)} className="mt-1 w-full rounded border border-subtle bg-canvas px-2 py-2 text-sm text-text-primary">
          {files.map((f) => <option key={f} value={f}>{humanize(f, 2)}</option>)}
        </select>
      </label>
      <ul className="hidden max-h-[720px] space-y-1 overflow-y-auto pr-1 lg:block">
        {files.map((f) => (
          <li key={f}>
            <button type="button" aria-pressed={f === current} onClick={() => setPicked(f)} className={`w-full rounded px-2.5 py-1.5 text-left text-xs ${f === current ? 'bg-cyan-accent/15 text-cyan-accent' : 'text-text-secondary hover:bg-elevated hover:text-text-primary'}`}>
              {humanize(f, 2)}
            </button>
          </li>
        ))}
      </ul>
      <div className="min-w-0 space-y-2">
        <iframe key={current} src={assetUrl(current)} title={humanize(current, 2)} sandbox="allow-scripts allow-downloads" className="h-[720px] w-full rounded border border-subtle bg-canvas" />
        <a href={assetUrl(current)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-cyan-accent hover:underline">Open in its own tab <ExternalLink className="h-3 w-3" /></a>
      </div>
    </div>
  );
}

export function LearningLabPage() {
  const [params, setParams] = useSearchParams();
  const section = SECTIONS.find((s) => s.id === params.get('section'))?.id ?? 'tools';
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <SectionHeader
        eyebrow="Teach and explore"
        title="Learning Lab"
        description="Calculators, a quiz, lesson material, printable parts, data and video. Everything opens or downloads from this site."
        right={<Badge variant="warning">Synthetic teaching material</Badge>}
      />
      <TabList tabs={SECTIONS} activeTab={section} onChange={(id) => setParams({ section: id }, { replace: true })} />

      {section === 'tools' ? <Tools /> : null}
      {section === 'quiz' ? <QuizPanel /> : null}

      {section === 'curriculum' ? (
        <div className="space-y-10">
          <Block title="Lessons" note="Slides, cards, manuals and posters. Files marked key or solutions hold answers.">
            <FolderGallery
              folders={[
                { dir: 'media/curriculum/slides', label: 'Slides', drop: 2 },
                { dir: 'media/curriculum/flashcards', label: 'Flashcards', drop: 2 },
                { dir: 'media/curriculum/quiz', label: 'Quiz cards', drop: 2 },
                { dir: 'media/curriculum/manuals', label: 'Manuals' },
                { dir: 'media/lab-worksheets', label: 'Lab worksheets' },
                { dir: 'media/curriculum/kits', label: 'Kits' },
                { dir: 'media/curriculum/wall-charts', label: 'Wall charts', drop: 2 },
                { dir: 'media/id', label: 'Bahasa Indonesia' },
                { dir: 'media/lms', label: 'For your LMS' },
              ]}
            />
          </Block>
          <Block title="Large prints">
            <FolderGallery folders={[{ dir: 'media/exhibition-a1', label: 'Exhibition panels, A1', drop: 3 }, { dir: 'media/cad-plates-a3', label: 'Technical plates, A3', drop: 3 }]} />
            <AssetGallery files={['poster-denryu-plant-anatomy-a1', 'poster-francis-turbine-deepdive'].flatMap((f) => [`media/${f}.png`, `media/${f}.pdf`]).concat('media/lab-worksheet-scenarios-a-f.pdf')} />
          </Block>
        </div>
      ) : null}

      {section === 'models' ? (
        <div className="space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Block title="Tabletop AR"><ArViewer /></Block>
            <Block title="3D printing" note="Preview a part, then download the STL.">
              <ModelPicker dirs="media/3d-print/**" label="Part" dropPrefixes={1} height={360} />
            </Block>
          </div>
          <Block title="Printed markers" note="One card per subsystem, for labelling a printed model or a classroom table."><AssetGallery dirs="images/ar-markers" dropPrefixes={2} /></Block>
          <Block title="Laser cutting"><AssetGallery dirs="media/laser-cut" dropPrefixes={1} /></Block>
        </div>
      ) : null}

      {section === 'video' ? (
        <FolderGallery
          folders={[
            { dir: 'media/shorts', label: 'Shorts', drop: 2 },
            { dir: 'media/turntables', label: 'Parts in 360', drop: 1 },
            { dir: 'media/subsystem-turntables', label: 'Subsystems in 360', drop: 3 },
            { dir: 'media/section-cuts', label: 'Section cuts', drop: 2 },
            { dir: 'media/runner-mode-videos', label: 'Runner modes', drop: 2 },
            { dir: 'media/energy-flow-clips', label: 'Energy flow', drop: 2 },
            { dir: 'media/stage-loops', label: 'Nine stages', drop: 2 },
            { dir: 'media/scenario-loops', label: 'Scenarios', drop: 1 },
            { dir: 'media/sim-3d-demos', label: 'Scenarios in 3D', drop: 1 },
            { dir: 'media/comparisons', label: 'Side by side', drop: 2 },
            { dir: 'media/tod-showcases', label: 'Time of day', drop: 2 },
            { dir: 'media/feature-demos', label: 'App features', drop: 2 },
          ]}
        />
      ) : null}

      {section === 'data' ? (
        <div className="space-y-10">
          <Block title="Datasets and notebooks" note="Generated from the teaching model. None of it is measured at a real plant.">
            <FolderGallery
              folders={[
                { dir: 'media/datasets', label: 'Sweeps and scenarios' },
                { dir: 'media/datasets-adv', label: 'Transients' },
                { dir: ['media/science-datasets', 'media/science-datasets/schemas'], label: 'Science sets' },
                { dir: 'media/notebooks', label: 'Notebooks' },
                { dir: 'media/notebooks-adv', label: 'Advanced notebooks' },
                { dir: ['media/api', 'media/api-examples'], label: 'API' },
              ]}
            />
          </Block>
          <Block title="How the app is built">
            <FolderGallery
              folders={[
                { dir: 'media/dev-arch', label: 'Architecture', drop: 2 },
                { dir: 'media/dev', label: 'Asset rules' },
                { dir: 'media/design-system', label: 'Design system', drop: 1 },
                { dir: 'media/qa', label: 'Render checks', drop: 1 },
              ]}
            />
            <AssetGallery files={['media/architecture-system-diagram.svg']} />
          </Block>
          <Block title="Performance charts" note="Illustrative drawings from the asset pack. They were not measured on this build.">
            <AssetGallery dirs="media/benchmarks" dropPrefixes={2} />
          </Block>
        </div>
      ) : null}

      {section === 'materials' ? <MaterialLibrary /> : null}

      {section === 'press' ? (
        <FolderGallery
          folders={[
            { dir: ['images/brand', 'images/brand-ext'], label: 'Logos', drop: 1 },
            { dir: 'media/wallpapers', label: 'Wallpapers', drop: 2 },
            { dir: 'media/social-cards-w6', label: 'Social cards', drop: 3 },
            { dir: 'media/banners-w6', label: 'Banners', drop: 3 },
            { dir: 'media/publishing', label: 'Figures and badges' },
            { dir: 'media/community', label: 'Community' },
            { dir: 'media/kiosk', label: 'Kiosk', drop: 1 },
            { dir: 'media/store-assets', label: 'App screenshots', drop: 1 },
            { dir: 'media/baselines', label: 'Earlier versions', drop: 2 },
            { dir: 'media', label: 'Demos' },
          ]}
        />
      ) : null}
    </div>
  );
}
