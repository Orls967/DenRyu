import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AssetImage } from '@/components/assets/AssetImage';
import { useUiStore } from '@/stores/uiStore';

/** Keyboard and gesture help, opened from the header or with `?`. */
export function HelpDialog() {
  const open = useUiStore((s) => s.helpOpen);
  const setOpen = useUiStore((s) => s.setHelpOpen);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName ?? '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (e.key === '?') setOpen(true);
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Controls and shortcuts" className="fixed inset-0 z-[60] flex items-center justify-center bg-canvas/85 p-4" onClick={() => setOpen(false)}>
      <div className="max-h-full w-full max-w-3xl overflow-y-auto rounded-md border border-subtle bg-surface p-4" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Controls and shortcuts</h2>
          <button ref={ref} type="button" aria-label="Close help" onClick={() => setOpen(false)} className="rounded border border-subtle p-1.5 hover:border-cyan-accent">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-3">
          <AssetImage src="images/ui/overlay-3d-navigation-gesture-guide.svg" alt="Touch and mouse gestures for the 3D view" eager />
          <AssetImage src="images/ui/overlay-keyboard-shortcuts-map.svg" alt="Keyboard shortcuts" eager />
          <AssetImage src="images/accessibility/guide-screenreader-landmarks.svg" alt="Screen reader landmarks" />
        </div>
      </div>
    </div>
  );
}
