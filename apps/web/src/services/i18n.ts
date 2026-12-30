import { create } from 'zustand';
import { useEffect } from 'react';
import { assetUrl } from '@/assets/registry';
import { usePrefsStore, type LanguageCode } from '@/stores/prefsStore';

/**
 * UI dictionaries live in `public/i18n`. They cover navigation, inspector tabs and
 * simulator controls; article text stays in English (its source of truth is `data/`).
 */
export interface UiStrings {
  lang: string;
  name: string;
  nav: Record<string, string>;
  inspectorTabs: Record<string, string>;
  controls: Record<string, string>;
}

interface I18nState {
  dictionaries: Partial<Record<LanguageCode, UiStrings>>;
  load: (lang: LanguageCode) => Promise<void>;
}

const useI18nStore = create<I18nState>((set, get) => ({
  dictionaries: {},
  load: async (lang) => {
    if (get().dictionaries[lang]) return;
    try {
      const res = await fetch(assetUrl(`i18n/ui-strings-${lang}.json`));
      if (!res.ok) return;
      const dict = (await res.json()) as UiStrings;
      set((s) => ({ dictionaries: { ...s.dictionaries, [lang]: dict } }));
    } catch {
      // Offline or missing dictionary: the built-in English labels stay in place.
    }
  },
}));

export function useDictionary(): UiStrings | undefined {
  const language = usePrefsStore((s) => s.language);
  const load = useI18nStore((s) => s.load);
  const dict = useI18nStore((s) => s.dictionaries[language]);
  useEffect(() => {
    void load(language);
  }, [language, load]);
  return dict;
}

type Section = 'nav' | 'inspectorTabs' | 'controls';

/** Returns `t(section, key, englishLabel)`; English keeps the built-in label. */
export function useT() {
  const language = usePrefsStore((s) => s.language);
  const dict = useDictionary();
  return (section: Section, key: string, english: string): string =>
    language === 'en' ? english : (dict?.[section]?.[key] ?? english);
}

export const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  id: 'Bahasa Indonesia',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português (Brasil)',
  ja: '日本語',
  ko: '한국어',
  zh: '中文',
  ar: 'العربية',
};
