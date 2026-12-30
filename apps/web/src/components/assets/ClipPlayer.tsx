import { useEffect, useRef } from 'react';
import { assetUrl } from '@/assets/registry';
import { useUiStore } from '@/stores/uiStore';

/**
 * Looping clip. `base` is the path without extension; the WebM plays inline and the
 * GIF twin is offered as a download for slides and documents.
 */
export function ClipPlayer({ base, title, poster, gif = true, className = '' }: { base: string; title: string; poster?: string; gif?: boolean; className?: string }) {
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reducedMotion) {
      v.pause();
      return;
    }
    const io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => undefined);
      else v.pause();
    });
    io?.observe(v);
    return () => io?.disconnect();
  }, [base, reducedMotion]);
  return (
    <figure className={`overflow-hidden rounded border border-subtle bg-canvas/50 ${className}`}>
      <video
        ref={ref}
        key={base}
        src={assetUrl(`${base}.webm`)}
        poster={poster ? assetUrl(poster) : undefined}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={title}
        className="block w-full"
      />
      <figcaption className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px] text-text-secondary">
        <span className="truncate">{title}</span>
        <span className="flex shrink-0 gap-2 font-mono">
          <a className="text-cyan-accent hover:underline" href={assetUrl(`${base}.webm`)} download>WEBM</a>
          {gif ? <a className="text-cyan-accent hover:underline" href={assetUrl(`${base}.gif`)} download>GIF</a> : null}
        </span>
      </figcaption>
    </figure>
  );
}
