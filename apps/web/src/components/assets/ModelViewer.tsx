import { lazy, Suspense, useMemo, useState, type ComponentProps } from 'react';
import { humanize } from '@/assets/registry';
import { Skeleton } from '@/components/assets/Skeleton';
import { useAssetList } from '@/components/assets/useAssets';

const GlbViewer = lazy(() => import('@/components-3d/viewer/GlbViewer'));

/** Three.js viewer in its own chunk so pages without 3D stay light. */
export function ModelViewer(props: ComponentProps<typeof GlbViewer>) {
  return (
    <Suspense fallback={<div style={{ height: props.height ?? 260 }}><Skeleton kind="3d-viewport" label={`Loading ${props.title}`} /></div>}>
      <GlbViewer {...props} />
    </Suspense>
  );
}

/** One viewer with a picker over several models, so only one WebGL context is alive. */
export function ModelPicker({ dirs, files, label, dropPrefixes = 0, height }: { dirs?: string | string[]; files?: string[]; label: string; dropPrefixes?: number; height?: number }) {
  const listed = useAssetList(dirs ?? []);
  const items = useMemo(() => (files ?? listed).filter((f) => /\.(glb|stl)$/.test(f)), [files, listed]);
  const [picked, setPicked] = useState<string | null>(null);
  const current = picked && items.includes(picked) ? picked : items[0];
  if (!current) return null;
  return (
    <div className="space-y-2">
      {items.length > 1 ? (
        <label className="flex items-center gap-2 text-xs text-text-secondary">
          <span className="shrink-0">{label}</span>
          <select value={current} onChange={(e) => setPicked(e.target.value)} className="min-w-0 flex-1 rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary">
            {items.map((f) => (
              <option key={f} value={f}>{humanize(f, dropPrefixes)}</option>
            ))}
          </select>
        </label>
      ) : null}
      <ModelViewer key={current} file={current} title={humanize(current, dropPrefixes)} height={height} />
    </div>
  );
}
