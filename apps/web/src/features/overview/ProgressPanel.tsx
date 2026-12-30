import { useState } from 'react';
import { Download } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import { AssetImage } from '@/components/assets/AssetImage';
import { Panel } from '@/components/ui/Primitives';
import { usePrefsStore } from '@/stores/prefsStore';
import { BADGES, TRACKS, useProgressStore } from '@/stores/progressStore';

const pct = (v: number) => `${Math.round(Math.min(1, v) * 100)}%`;

/** Badges and track certificates earned in this browser. */
export function ProgressPanel() {
  const progress = useProgressStore();
  const language = usePrefsStore((s) => s.language);
  const [certLang, setCertLang] = useState<'en' | 'id'>(language === 'id' ? 'id' : 'en');
  const earned = BADGES.filter((b) => b.progress(progress) >= 1).length;
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold text-text-primary">Your progress</h2>
          <p className="text-xs text-text-secondary">{earned} of {BADGES.length} badges. Saved in this browser only; these are study records, not accredited qualifications.</p>
        </div>
        {earned > 0 || progress.components.length > 0 ? (
          <button type="button" onClick={progress.resetProgress} className="text-xs text-text-secondary underline hover:text-text-primary">Clear my progress</button>
        ) : null}
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12">
        {BADGES.map((b) => {
          const value = b.progress(progress);
          const done = value >= 1;
          return (
            <div key={b.file} title={b.how} className="text-center">
              <AssetImage src={`images/badges-achievements/${b.file}.svg`} alt={`${b.title} badge, ${done ? 'earned' : `${pct(value)} done`}`} imgClassName={`w-full h-auto ${done ? '' : 'opacity-30 grayscale'}`} />
              <div className="mt-1 text-[11px] font-medium text-text-primary">{b.title}</div>
              <div className="text-[10px] leading-snug text-text-secondary">{done ? 'Earned' : b.how}</div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {TRACKS.map((t) => {
          const value = t.progress(progress);
          const done = value >= 1;
          const file = `images/certificates-tracks/cert-track-${t.id}-${certLang}.svg`;
          return (
            <Panel key={t.id} className="space-y-2 p-3">
              <AssetImage src={file} alt={`${t.title} certificate`} zoom imgClassName={`w-full h-auto ${done ? '' : 'opacity-40'}`} />
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-text-primary">{t.title}</span>
                <span className="font-mono text-text-secondary">{pct(value)}</span>
              </div>
              <div className="h-1 overflow-hidden rounded bg-elevated"><div className="h-full bg-cyan-accent" style={{ width: pct(value) }} /></div>
              {done ? (
                <a href={assetUrl(file)} download className="inline-flex items-center gap-1.5 text-xs text-cyan-accent hover:underline"><Download className="h-3.5 w-3.5" />Download certificate</a>
              ) : (
                <p className="text-[11px] text-text-secondary">{t.how}</p>
              )}
            </Panel>
          );
        })}
      </div>
      <label className="flex items-center gap-2 text-xs text-text-secondary">
        Certificate language
        <select value={certLang} onChange={(e) => setCertLang(e.target.value as 'en' | 'id')} className="rounded border border-subtle bg-canvas px-2 py-1 text-xs text-text-primary">
          <option value="en">English</option>
          <option value="id">Bahasa Indonesia</option>
        </select>
      </label>
    </section>
  );
}
