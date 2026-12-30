import { assetUrl } from '@/assets/registry';
import { usePrefsStore } from '@/stores/prefsStore';

/**
 * Small channel mixer on top of HTMLAudio. Effects, ambience and music stay silent
 * until the user turns sound on; narration plays whenever its play button is pressed.
 */
export type AudioChannel = 'voice' | 'music' | 'ambient' | 'weather' | 'sfx';

const GAIN: Record<AudioChannel, number> = { voice: 1, music: 0.35, ambient: 0.4, weather: 0.35, sfx: 0.55 };
const channels = new Map<AudioChannel, { path: string; el: HTMLAudioElement }>();

const canPlay = () => typeof window !== 'undefined' && typeof Audio !== 'undefined' && !import.meta.env.VITEST;

function start(path: string, channel: AudioChannel, loop: boolean, gain = 1): HTMLAudioElement {
  const el = new Audio(assetUrl(path));
  el.loop = loop;
  el.volume = Math.min(1, usePrefsStore.getState().volume * GAIN[channel] * gain);
  el.play().catch(() => undefined); // Autoplay policies may reject until the first gesture.
  return el;
}

/** One-shot effect; needs sound to be switched on. */
export function playSfx(path: string, gain = 1): void {
  if (!canPlay() || !usePrefsStore.getState().audioEnabled) return;
  start(path, 'sfx', false, gain);
}

let clip: { el: HTMLAudioElement; ended: () => void } | null = null;

/** Plays one sound the user asked for, whatever the sound setting; returns a stop function. */
export function playClip(path: string, onEnd: () => void): () => void {
  if (!canPlay()) return () => undefined;
  if (clip) {
    clip.el.pause();
    clip.ended();
  }
  const el = start(path, 'voice', false);
  const own = { el, ended: onEnd };
  clip = own;
  el.addEventListener('ended', onEnd);
  el.addEventListener('error', onEnd);
  return () => {
    el.pause();
    if (clip === own) clip = null;
  };
}

export function playSonification(name: string): void {
  if (!usePrefsStore.getState().sonification) return;
  playSfx(`audio/sonification/sonify-${name}.ogg`, 1.2);
}

/** Looping bed on its own channel; passing null fades the channel out. */
export function setLoop(channel: 'music' | 'ambient' | 'weather', path: string | null, gain = 1): void {
  if (!canPlay()) return;
  const current = channels.get(channel);
  if (current?.path === path && !current.el.paused) return;
  if (current) {
    current.el.pause();
    channels.delete(channel);
  }
  if (!path) return;
  channels.set(channel, { path, el: start(path, channel, true, gain) });
}

export function stopAllLoops(): void {
  (['music', 'ambient', 'weather'] as const).forEach((c) => setLoop(c, null));
}

export function applyVolume(): void {
  channels.forEach(({ el }, channel) => {
    el.volume = Math.min(1, usePrefsStore.getState().volume * GAIN[channel]);
  });
}

/** Continuous layer with a live gain, used for the turbine stems. */
export class StemLayer {
  private el: HTMLAudioElement | null = null;
  constructor(private readonly path: string) {}
  set(gain: number, rate = 1): void {
    if (!canPlay()) return;
    const on = usePrefsStore.getState().audioEnabled && gain > 0.01;
    if (!on) {
      this.stop();
      return;
    }
    if (!this.el) {
      this.el = new Audio(assetUrl(this.path));
      this.el.loop = true;
      this.el.play().catch(() => undefined);
    }
    this.el.volume = Math.min(1, gain * usePrefsStore.getState().volume * 0.5);
    this.el.playbackRate = Math.min(2, Math.max(0.5, rate));
  }
  stop(): void {
    this.el?.pause();
    this.el = null;
  }
}

/** UI sounds: `micro-ui` for interaction feedback. */
export const uiSound = (name: 'camera-fly-swoosh' | 'copy-formula-chime' | 'explode-collapse-whoosh' | 'explode-expand-whoosh' | 'hover-tick-soft' | 'isolate-focus-ping' | 'reset-defaults-sweep' | 'search-empty-thud' | 'search-found-blip' | 'select-component-pop' | 'slider-detent-notch' | 'tab-switch-click') =>
  playSfx(`audio/micro-ui/ui-${name}.ogg`, 0.7);
