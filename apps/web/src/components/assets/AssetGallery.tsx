import { useMemo, useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { assetKind, assetUrl, extOf, humanize } from '@/assets/registry';
import { AssetImage } from '@/components/assets/AssetImage';
import { ClipPlayer } from '@/components/assets/ClipPlayer';
import { useAssetList } from '@/components/assets/useAssets';

/** Card grid over one or more asset directories: images zoom, clips play, documents open or download. */
export function AssetGallery({
  dirs,
  files: given,
  dropPrefixes = 0,
  columns = 'sm:grid-cols-2 xl:grid-cols-3',
  filter,
  pageSize = 24,
}: {
  dirs?: string | string[];
  files?: string[];
  dropPrefixes?: number;
  columns?: string;
  filter?: (path: string) => boolean;
  pageSize?: number;
}) {
  const listed = useAssetList(dirs ?? []);
  const [limit, setLimit] = useState(pageSize);
  const files = useMemo(() => {
    const all = (given ?? listed).filter((f) => (filter ? filter(f) : true));
    const set = new Set(all);
    // A GIF or poster that belongs to a WebM is shown through its player.
    return all.filter((f) => !(/\.(gif|png)$/.test(f) && set.has(f.replace(/\.(gif|png)$/, '.webm'))));
  }, [given, listed, filter]);
  const twins = useMemo(() => new Set(given ?? listed), [given, listed]);
  const images = files.filter((f) => assetKind(f) === 'image').map((src) => ({ src, title: humanize(src, dropPrefixes) }));

  if (!files.length && (given ?? listed).length) return <p className="text-xs text-text-secondary">Nothing here matches your search.</p>;
  return (
    <div className="space-y-3">
      <div className={`grid grid-cols-1 gap-3 ${columns}`}>
        {files.slice(0, limit).map((f) => {
          const title = humanize(f, dropPrefixes);
          const kind = assetKind(f);
          if (kind === 'video') {
            const base = f.replace(/\.webm$/, '');
            return <ClipPlayer key={f} base={base} title={title} gif={twins.has(`${base}.gif`)} poster={twins.has(`${base}.png`) ? `${base}.png` : undefined} />;
          }
          if (kind === 'image') {
            return (
              <figure key={f} className="min-w-0">
                <AssetImage src={f} alt={title} zoom group={images} imgClassName={`w-full max-h-72 object-contain ${f.includes('monochrome') ? 'bg-white' : ''}`} />
                <figcaption className="mt-1 flex items-center justify-between gap-2 text-[11px] text-text-secondary">
                  <span className="truncate">{title}</span>
                  <a className="shrink-0 font-mono text-cyan-accent hover:underline" href={assetUrl(f)} download>{extOf(f).toUpperCase()}</a>
                </figcaption>
              </figure>
            );
          }
          return <FileRow key={f} path={f} title={title} />;
        })}
      </div>
      {files.length > limit ? (
        <button type="button" onClick={() => setLimit((l) => l + pageSize)} className="w-full rounded border border-subtle bg-elevated px-3 py-2 text-xs text-text-primary hover:border-cyan-accent">
          Show {Math.min(pageSize, files.length - limit)} more of {files.length}
        </button>
      ) : null}
    </div>
  );
}

export function FileRow({ path, title, note }: { path: string; title: string; note?: string }) {
  const kind = assetKind(path);
  const viewable = kind === 'pdf' || kind === 'html' || kind === 'data';
  return (
    <div className="flex items-center justify-between gap-3 rounded border border-subtle bg-canvas/50 px-3 py-2 text-xs">
      <div className="min-w-0">
        <div className="truncate font-medium text-text-primary" title={title}>{title}</div>
        <div className="font-mono text-[10px] uppercase text-text-muted">{note ?? extOf(path)}</div>
      </div>
      <div className="flex shrink-0 gap-1.5">
        {viewable ? (
          <a className="rounded border border-subtle p-1.5 text-text-secondary hover:border-cyan-accent hover:text-cyan-accent" href={assetUrl(path)} target="_blank" rel="noreferrer" aria-label={`Open ${title}`}>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : null}
        <a className="rounded border border-subtle p-1.5 text-text-secondary hover:border-cyan-accent hover:text-cyan-accent" href={assetUrl(path)} download aria-label={`Download ${title}`}>
          <Download className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
