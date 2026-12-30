import { useEffect } from 'react';
import { fetchAssetJson } from '@/components/assets/useAssets';
import { usePrefsStore, type ThemeId } from '@/stores/prefsStore';

interface ThemePack {
  name: string;
  tokens: Record<string, string | number | boolean>;
}

const THEME_FILES: Record<Exclude<ThemeId, 'default'>, string> = {
  classroom: 'data-packs/theme-classroom-projector-preset.json',
  colorblind: 'data-packs/theme-wcag-colorblind-preset.json',
};

const TOKEN_TO_VAR: Record<string, string> = {
  bgPrimary: '--denryu-bg-canvas',
  bgSurface: '--denryu-bg-surface',
  bgElevated: '--denryu-bg-elevated',
  textPrimary: '--denryu-text-primary',
  textSecondary: '--denryu-text-secondary',
  borderSubtle: '--denryu-border-subtle',
  accentCyan: '--denryu-accent-cyan',
  accentWater: '--denryu-accent-water',
  accentEnergy: '--denryu-accent-energy',
  statusOk: '--denryu-status-success',
  statusWarn: '--denryu-status-warning',
  statusDanger: '--denryu-status-error',
};

/** Applies the colour tokens of the selected theme pack to the document root. */
export function useThemePack(): void {
  const theme = usePrefsStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    const clear = () => {
      Object.values(TOKEN_TO_VAR).forEach((v) => root.style.removeProperty(v));
      root.style.removeProperty('--denryu-text-muted');
      root.style.removeProperty('--denryu-border-focus');
      root.style.removeProperty('font-size');
      delete root.dataset.theme;
    };
    if (theme === 'default') {
      clear();
      return;
    }
    let live = true;
    fetchAssetJson<ThemePack>(THEME_FILES[theme]).then(
      ({ tokens }) => {
        if (!live) return;
        clear();
        root.dataset.theme = theme;
        for (const [key, cssVar] of Object.entries(TOKEN_TO_VAR)) {
          if (typeof tokens[key] === 'string') root.style.setProperty(cssVar, tokens[key]);
        }
        root.style.setProperty('--denryu-text-muted', String(tokens.textSecondary));
        root.style.setProperty('--denryu-border-focus', String(tokens.accentCyan));
        root.style.setProperty('font-size', `${Number(tokens.labelFontScale ?? 1) * 100}%`);
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [theme]);
}
