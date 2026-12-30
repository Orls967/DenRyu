import { useEffect, useRef, useState } from 'react';
import { Pause, Volume2 } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import { usePrefsStore, type LanguageCode } from '@/stores/prefsStore';

export type NarrationKind = 'component' | 'stage' | 'subsystem' | 'glossary' | 'scenario';

const SUPPORTED: Record<NarrationKind, readonly LanguageCode[]> = {
  component: ['de', 'en', 'es', 'fr', 'id', 'ja'],
  stage: ['ar', 'de', 'en', 'es', 'fr', 'id', 'ja', 'ko', 'pt', 'zh'],
  subsystem: ['en', 'id'],
  glossary: ['en', 'id'],
  scenario: ['en', 'id'],
};

function narrationPath(kind: NarrationKind, id: string, lang: LanguageCode): string {
  if (kind === 'component') return `audio/components/${lang}/audio-${id}.mp3`;
  if (kind === 'glossary') return `audio/glossary/${lang}/glos-${id}.mp3`;
  if (kind === 'scenario') return `audio/scenarios/${lang}/vo-${id.split('-').slice(0, 2).join('-')}.mp3`;
  return `audio/voiceover/${lang}/vo-${id}.mp3`;
}

/** Only one narration speaks at a time across the app. */
let active: HTMLAudioElement | null = null;

/** Play button for recorded narration; falls back to English when a language has no recording. */
export function Narration({ kind, id, label, className = '' }: { kind: NarrationKind; id: string; label: string; className?: string }) {
  const language = usePrefsStore((s) => s.language);
  const lang = SUPPORTED[kind].includes(language) ? language : 'en';
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [caption, setCaption] = useState('');
  const src = assetUrl(narrationPath(kind, id, lang));

  useEffect(() => {
    setPlaying(false);
    setFailed(false);
    setCaption('');
    const el = audio.current;
    return () => {
      if (el && !el.paused) el.pause();
    };
  }, [src]);

  useEffect(() => {
    const track = audio.current?.textTracks?.[0];
    if (!track) return;
    track.mode = 'hidden';
    const onCue = () => setCaption(track.activeCues?.length ? ((track.activeCues[0] as VTTCue).text ?? '') : '');
    track.addEventListener('cuechange', onCue);
    return () => track.removeEventListener('cuechange', onCue);
  }, [src]);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    if (active && active !== el) active.pause();
    active = el;
    el.volume = usePrefsStore.getState().volume;
    el.play().catch(() => setFailed(true));
  };

  return (
    <div className={className}>
      <audio
        ref={audio}
        key={src}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setCaption('')}
      >
        {kind === 'stage' ? <track kind="captions" srcLang={lang} src={assetUrl(`audio/captions/${lang}/${id}.vtt`)} default /> : null}
      </audio>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} narration for ${label}`}
        className="inline-flex items-center gap-1.5 rounded border border-subtle bg-canvas px-2 py-1 text-[11px] text-text-secondary hover:border-cyan-accent hover:text-text-primary"
      >
        {playing ? <Pause className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
        {playing ? 'Pause' : 'Listen'}
        {lang !== language ? <span className="text-text-muted">(English)</span> : null}
      </button>
      {failed ? <p className="mt-1 text-[11px] text-status-warning">This narration could not be played.</p> : null}
      {caption ? <p lang={lang} dir={lang === 'ar' ? 'rtl' : undefined} className="mt-1.5 rounded bg-canvas/70 px-2 py-1 text-xs text-text-primary">{caption}</p> : null}
    </div>
  );
}
