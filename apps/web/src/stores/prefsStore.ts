import { create } from 'zustand';

export const LANGUAGES = ['en', 'id', 'es', 'fr', 'de', 'pt', 'ja', 'ko', 'zh', 'ar'] as const;
export type LanguageCode = (typeof LANGUAGES)[number];

export type ThemeId = 'default' | 'classroom' | 'colorblind';
export type PersonaId = string | null;

interface PersistedPrefs {
  language: LanguageCode;
  audioEnabled: boolean;
  musicEnabled: boolean;
  sonification: boolean;
  volume: number;
  theme: ThemeId;
  persona: PersonaId;
  onboardingSeen: boolean;
}

interface PrefsState extends PersistedPrefs {
  setPrefs: (partial: Partial<PersistedPrefs>) => void;
}

const KEY = 'denryu-prefs-v1';
const DEFAULTS: PersistedPrefs = {
  language: 'en',
  audioEnabled: false,
  musicEnabled: false,
  sonification: false,
  volume: 0.6,
  theme: 'default',
  persona: null,
  onboardingSeen: false,
};

export function readStored<T extends object>(key: string, defaults: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<T>) } : { ...defaults };
  } catch {
    return { ...defaults };
  }
}

export function writeStored(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be blocked (private mode); preferences then last for the session only.
  }
}

export const usePrefsStore = create<PrefsState>((set, get) => ({
  ...readStored(KEY, DEFAULTS),
  setPrefs: (partial) => {
    set(partial);
    const state = get();
    const keys = Object.keys(DEFAULTS) as (keyof PersistedPrefs)[];
    writeStored(KEY, Object.fromEntries(keys.map((k) => [k, state[k]])));
  },
}));
