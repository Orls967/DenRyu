import { useMemo, useState } from 'react';
import { componentAssets, humanize, LOD0_COMPONENTS } from '@/assets/registry';
import { SURFACE_RULES, type SurfaceSpec } from '@/components-3d/materials/surfaceRules';
import { AssetImage } from '@/components/assets/AssetImage';
import { ModelPicker, ModelViewer } from '@/components/assets/ModelViewer';
import { COMPONENT_EXTRAS } from '@/features/plant-anatomy/componentExtras';
import type { ComponentId } from '@/types/domain';

const pill = (on: boolean) => `rounded border px-2 py-0.5 text-[11px] ${on ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent' : 'border-subtle bg-canvas text-text-secondary hover:text-text-primary'}`;

/** Component model, sub-parts, micro cutaways and materials. The viewer loads on demand. */
export function InspectorModels({ componentId }: { componentId: ComponentId }) {
  const [view, setView] = useState<'closed' | 'component' | 'parts' | 'materials'>('closed');
  const art = componentAssets(componentId);
  const extras = COMPONENT_EXTRAS[componentId];
  const componentFiles = [
    ...(LOD0_COMPONENTS.has(componentId) ? [`models/components/${componentId}-lod0.glb`] : []),
    art.glb,
    art.glbLod1,
    art.glbLod2,
    art.clay,
    art.xray,
  ];
  const partFiles = [...(extras?.parts ?? []).map((p) => `models/parts/part-${p}.glb`), ...(extras?.micro ?? []).map((m) => `models/micro-cutaways/mcut-${m}.glb`)];
  const surfaces = useMemo(() => {
    const seen = new Map<string, SurfaceSpec>();
    Object.values(SURFACE_RULES[componentId] ?? {}).forEach((s) => seen.set(s.set, s));
    return [...seen.values()];
  }, [componentId]);
  const [surface, setSurface] = useState(0);
  const spec = surfaces[Math.min(surface, surfaces.length - 1)];
  const sampleSpec = useMemo(() => (spec ? { ...spec, scale: 0.5, trueColor: 1 } : null), [spec]);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1" role="group" aria-label="3D detail">
        <button type="button" aria-pressed={view === 'component'} className={pill(view === 'component')} onClick={() => setView(view === 'component' ? 'closed' : 'component')}>3D model</button>
        {partFiles.length ? (
          <button type="button" aria-pressed={view === 'parts'} className={pill(view === 'parts')} onClick={() => setView(view === 'parts' ? 'closed' : 'parts')}>Sub-parts ({partFiles.length})</button>
        ) : null}
        {sampleSpec ? (
          <button type="button" aria-pressed={view === 'materials'} className={pill(view === 'materials')} onClick={() => setView(view === 'materials' ? 'closed' : 'materials')}>Surface samples ({surfaces.length})</button>
        ) : null}
      </div>
      {view === 'component' ? <ModelPicker key={componentId} files={componentFiles} label="Version" /> : null}
      {view === 'parts' ? <ModelPicker key={componentId} files={partFiles} label="Part" dropPrefixes={1} /> : null}
      {view === 'materials' && sampleSpec ? (
        <div className="space-y-1.5">
          <div className="flex flex-wrap gap-1">
            {surfaces.map((s, i) => (
              <button key={s.set} type="button" aria-pressed={i === surface} className={pill(i === surface)} onClick={() => setSurface(i)}>{humanize(s.set)}</button>
            ))}
          </div>
          <ModelViewer key={sampleSpec.set} material={sampleSpec} title={humanize(sampleSpec.set)} height={200} />
        </div>
      ) : null}
      {(extras?.materials ?? []).map((m) => (
        <AssetImage key={m} src={`images/materials-spec/mat-card-${m}.svg`} alt={`Material card: ${humanize(m)}`} zoom />
      ))}
    </div>
  );
}

/** Animated mechanism for components that have one. */
export function MechanismViewer({ componentId }: { componentId: ComponentId }) {
  const [open, setOpen] = useState(false);
  const files = (COMPONENT_EXTRAS[componentId]?.animated ?? []).map((a) => `models/animated/anim-${a}.glb`);
  if (!files.length) return null;
  return (
    <div className="space-y-2">
      <button type="button" aria-expanded={open} className={pill(open)} onClick={() => setOpen((v) => !v)}>{open ? 'Hide mechanism' : 'Watch the mechanism in 3D'}</button>
      {open ? <ModelPicker key={componentId} files={files} label="Motion" dropPrefixes={1} /> : null}
    </div>
  );
}
