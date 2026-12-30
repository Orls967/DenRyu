import { useState } from 'react';
import { humanize } from '@/assets/registry';
import { AssetImage } from '@/components/assets/AssetImage';
import { useUiStore } from '@/stores/uiStore';

/** Self-animating SVG; with reduced motion it stays hidden until asked for. */
export function LiveDiagram({ name, title }: { name: string; title?: string }) {
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const [allowed, setAllowed] = useState(false);
  const label = title ?? humanize(name, 1);
  if (reducedMotion && !allowed) {
    return (
      <button type="button" onClick={() => setAllowed(true)} className="w-full rounded border border-subtle bg-canvas/50 px-3 py-4 text-left text-xs text-text-secondary hover:border-cyan-accent hover:text-text-primary">
        Show moving diagram: {label}
      </button>
    );
  }
  return (
    <figure>
      <AssetImage src={`animations/svg-live/${name}.svg`} alt={label} zoom />
      <figcaption className="mt-1 text-[11px] text-text-secondary">{label}</figcaption>
    </figure>
  );
}
