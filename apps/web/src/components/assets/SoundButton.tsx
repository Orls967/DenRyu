import { useEffect, useRef, useState } from 'react';
import { Square, Volume1 } from 'lucide-react';
import { playClip } from '@/services/audio';

/** Plays one recorded or synthetic sound on request, even when page sound is off. */
export function SoundButton({ path, label }: { path: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const toggle = () => {
    if (playing) {
      stop.current?.();
      setPlaying(false);
      return;
    }
    stop.current = playClip(path, () => setPlaying(false));
    setPlaying(true);
  };
  return (
    <button
      type="button"
      aria-pressed={playing}
      onClick={toggle}
      className="inline-flex items-center gap-1.5 rounded border border-subtle bg-canvas px-2 py-1 text-[11px] text-text-secondary hover:border-cyan-accent hover:text-text-primary"
    >
      {playing ? <Square className="h-3 w-3" /> : <Volume1 className="h-3 w-3" />}
      {label}
    </button>
  );
}
