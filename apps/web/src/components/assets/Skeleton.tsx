import { assetUrl } from '@/assets/registry';

export type SkeletonKind = '3d-viewport' | 'insights-matrix' | 'inspector-panel' | 'library-cards' | 'recharts-2x2' | 'simulator-kpi-grid';

export function Skeleton({ kind, label = 'Loading' }: { kind: SkeletonKind; label?: string }) {
  return (
    <div role="status" aria-label={label} className="flex h-full w-full items-center justify-center overflow-hidden">
      <img src={assetUrl(`images/skeletons/skel-${kind}.svg`)} alt="" className="h-full max-h-full w-full animate-pulse object-contain motion-reduce:animate-none" />
    </div>
  );
}

/** Illustrated state (`images/ui/*`) shared by errors, empty results and offline notices. */
export function StateArt({ name, className = 'mx-auto w-72 max-w-full' }: { name: string; className?: string }) {
  return <img src={assetUrl(`images/ui/${name}.svg`)} alt="" className={className} />;
}
