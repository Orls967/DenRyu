import type { Config } from 'tailwindcss';

/** Lets opacity modifiers (`bg-surface/95`) work on CSS-variable colours, which Tailwind otherwise drops. */
const token = (name: string) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('--denryu-bg-canvas'),
        surface: token('--denryu-bg-surface'),
        elevated: token('--denryu-bg-elevated'),
        subtle: token('--denryu-border-subtle'),
        focus: token('--denryu-border-focus'),
        'text-primary': token('--denryu-text-primary'),
        'text-secondary': token('--denryu-text-secondary'),
        'text-muted': token('--denryu-text-muted'),
        cyan: {
          accent: token('--denryu-accent-cyan'),
        },
        water: {
          accent: token('--denryu-accent-water'),
        },
        energy: {
          accent: token('--denryu-accent-energy'),
        },
        status: {
          success: token('--denryu-status-success'),
          warning: token('--denryu-status-warning'),
          error: token('--denryu-status-error'),
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
