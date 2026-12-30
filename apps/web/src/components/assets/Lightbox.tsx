import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import { useLightboxStore } from '@/stores/lightboxStore';

export function Lightbox() {
  const { items, index, step, close } = useLightboxStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const isOpen = Boolean(item);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (['Escape', 'ArrowRight', 'ArrowLeft'].includes(e.key)) e.stopImmediatePropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      previous?.focus?.();
    };
  }, [isOpen, close, step]);

  if (!item) return null;
  const btn = 'inline-flex h-9 w-9 items-center justify-center rounded border border-subtle bg-elevated text-text-primary hover:border-cyan-accent';
  return (
    <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[70] flex flex-col bg-canvas/95 p-3 sm:p-6" onClick={close}>
      <div className="flex items-center justify-between gap-3 pb-3" onClick={(e) => e.stopPropagation()}>
        <h2 className="truncate text-sm font-semibold text-text-primary">{item.title}</h2>
        <div className="flex items-center gap-2">
          {items.length > 1 ? (
            <>
              <button type="button" className={btn} aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft className="h-4 w-4" /></button>
              <span className="font-mono text-xs text-text-secondary">{index + 1}/{items.length}</span>
              <button type="button" className={btn} aria-label="Next image" onClick={() => step(1)}><ChevronRight className="h-4 w-4" /></button>
            </>
          ) : null}
          <a className={btn} href={assetUrl(item.src)} download aria-label="Download image"><Download className="h-4 w-4" /></a>
          <button ref={closeRef} type="button" className={btn} aria-label="Close image viewer" onClick={close}><X className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        <img src={assetUrl(item.src)} alt={item.title} className="mx-auto h-full w-full object-contain" onClick={(e) => e.stopPropagation()} />
      </div>
    </div>
  );
}
