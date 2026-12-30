import { useEffect, useRef, useState } from 'react';
import { HelpCircle, Languages, Settings2 } from 'lucide-react';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { applyVolume, playSfx, stopAllLoops } from '@/services/audio';
import { LANGUAGE_NAMES } from '@/services/i18n';
import { LANGUAGES, usePrefsStore, type LanguageCode, type ThemeId } from '@/stores/prefsStore';
import { useUiStore } from '@/stores/uiStore';

const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'default', label: 'Dark lab' },
  { id: 'classroom', label: 'Classroom projector' },
  { id: 'colorblind', label: 'Colour-blind safe' },
];

const btn = 'inline-flex h-8 items-center justify-center gap-1.5 rounded border px-2 text-xs transition-colors';

function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 text-xs">
      <span>
        <span className="text-text-primary">{label}</span>
        {hint ? <span className="block text-[11px] text-text-muted">{hint}</span> : null}
      </span>
      <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#36C5D9]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

export function SettingsMenu() {
  const prefs = usePrefsStore();
  const setHelpOpen = useUiStore((s) => s.setHelpOpen);
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const toggleReducedMotion = useUiStore((s) => s.toggleReducedMotion);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const setAudio = (on: boolean) => {
    prefs.setPrefs({ audioEnabled: on });
    if (on) playSfx('audio/sfx/sfx-ui-select.ogg');
    else stopAllLoops();
  };

  return (
    <div ref={root} className="relative flex items-center gap-1.5">
      <button
        type="button"
        aria-pressed={prefs.audioEnabled}
        aria-label={prefs.audioEnabled ? 'Turn sound off' : 'Turn sound on'}
        title={prefs.audioEnabled ? 'Sound on' : 'Sound off'}
        onClick={() => setAudio(!prefs.audioEnabled)}
        className={`${btn} ${prefs.audioEnabled ? 'border-cyan-accent/50 bg-cyan-accent/15 text-cyan-accent' : 'border-subtle bg-elevated text-text-secondary hover:text-text-primary'}`}
      >
        <AssetIcon src={prefs.audioEnabled ? 'icons/ui/icon-ui-audio-on.svg' : 'icons/ui/icon-ui-audio-mute.svg'} className="h-4 w-4" />
      </button>
      <button type="button" aria-label="Controls and shortcuts help" title="Help (?)" onClick={() => setHelpOpen(true)} className={`${btn} hidden border-subtle bg-elevated text-text-secondary hover:text-text-primary sm:inline-flex`}>
        <HelpCircle className="h-4 w-4" />
      </button>
      <button type="button" aria-label="Preferences" aria-expanded={open} onClick={() => setOpen((v) => !v)} className={`${btn} border-subtle bg-elevated text-text-secondary hover:text-text-primary`}>
        <Settings2 className="h-4 w-4" />
        <span className="font-mono uppercase">{prefs.language}</span>
      </button>

      {open ? (
        <div role="dialog" aria-label="Preferences" className="absolute right-0 top-10 z-50 w-72 space-y-4 rounded-md border border-subtle bg-surface p-4 shadow-xl">
          <div className="space-y-1.5">
            <label htmlFor="pref-language" className="flex items-center gap-1.5 text-xs font-medium text-text-primary">
              <Languages className="h-3.5 w-3.5 text-cyan-accent" /> Language
            </label>
            <select
              id="pref-language"
              value={prefs.language}
              onChange={(e) => prefs.setPrefs({ language: e.target.value as LanguageCode })}
              className="w-full rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{LANGUAGE_NAMES[l]}</option>
              ))}
            </select>
            <p className="text-[11px] text-text-muted">Applies to menus, controls, narration and subtitles. Articles stay in English.</p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pref-theme" className="text-xs font-medium text-text-primary">Colour theme</label>
            <select
              id="pref-theme"
              value={prefs.theme}
              onChange={(e) => prefs.setPrefs({ theme: e.target.value as ThemeId })}
              className="w-full rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary"
            >
              {THEMES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5 border-t border-subtle pt-3">
            <Toggle label="Sound" hint="Effects and plant ambience" checked={prefs.audioEnabled} onChange={setAudio} />
            <Toggle label="Background music" checked={prefs.musicEnabled} onChange={(v) => prefs.setPrefs({ musicEnabled: v })} />
            <Toggle label="Sonification" hint="Audio cues for efficiency, head and results" checked={prefs.sonification} onChange={(v) => prefs.setPrefs({ sonification: v })} />
            <label className="block text-xs text-text-primary">
              Volume
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(prefs.volume * 100)}
                onChange={(e) => {
                  prefs.setPrefs({ volume: Number(e.target.value) / 100 });
                  applyVolume();
                }}
                className="mt-1 h-1.5 w-full accent-[#36C5D9]"
              />
            </label>
          </div>

          <div className="border-t border-subtle pt-3">
            <button type="button" onClick={toggleReducedMotion} aria-pressed={reducedMotion} className="flex w-full items-center gap-2 rounded border border-subtle bg-elevated px-2.5 py-1.5 text-xs text-text-primary hover:border-cyan-accent">
              <AssetIcon src="icons/ui/icon-ui-reduced-motion.svg" className="h-4 w-4" />
              {reducedMotion ? 'Animations are reduced' : 'Reduce animations'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
