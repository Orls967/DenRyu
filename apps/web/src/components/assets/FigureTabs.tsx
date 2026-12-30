import { useState } from 'react';
import { AssetImage } from '@/components/assets/AssetImage';

export interface Figure {
  label: string;
  src: string;
  alt: string;
}

/** Shows one figure at a time; pills switch between related versions. */
export function FigureTabs({ figures, className = '' }: { figures: Figure[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const current = figures[Math.min(index, figures.length - 1)];
  if (!current) return null;
  return (
    <div className={className}>
      {figures.length > 1 ? (
        <div className="mb-1.5 flex flex-wrap gap-1" role="group" aria-label="Figure version">
          {figures.map((f, i) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`rounded border px-2 py-0.5 text-[11px] ${i === index ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-accent' : 'border-subtle bg-canvas text-text-secondary hover:text-text-primary'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}
      <AssetImage src={current.src} alt={current.alt} zoom group={figures.map((f) => ({ src: f.src, title: f.alt }))} />
    </div>
  );
}
