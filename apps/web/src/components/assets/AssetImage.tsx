import { useEffect, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import { useLightboxStore, type LightboxItem } from '@/stores/lightboxStore';

/** Lazy image with an error fallback and optional click-to-zoom. */
export function AssetImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-auto',
  zoom = false,
  group,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  zoom?: boolean;
  /** Images the viewer can step through; defaults to this one only. */
  group?: LightboxItem[];
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const open = useLightboxStore((s) => s.open);
  useEffect(() => setFailed(false), [src]);

  if (failed) {
    return (
      <div className={`rounded border border-dashed border-subtle bg-canvas/50 p-3 text-center text-[11px] text-text-muted ${className}`}>
        Image unavailable: {alt}
      </div>
    );
  }
  const img = (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={imgClassName}
      onError={() => setFailed(true)}
    />
  );
  if (!zoom) return className ? <div className={className}>{img}</div> : img;
  return (
    <button
      type="button"
      aria-label={`Enlarge ${alt}`}
      onClick={() => {
        const items = group ?? [{ src, title: alt }];
        open(items, Math.max(0, items.findIndex((i) => i.src === src)));
      }}
      className={`group relative block w-full overflow-hidden rounded border border-subtle bg-canvas/40 text-left hover:border-cyan-accent/60 ${className}`}
    >
      {img}
      <span className="pointer-events-none absolute right-1.5 top-1.5 rounded bg-canvas/80 p-1 text-text-secondary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
