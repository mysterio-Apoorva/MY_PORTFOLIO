import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#141e35',
          soft: '#1b2744',
          deep: '#10182b',
          card: '#1d2a49',
        },
        cream: {
          DEFAULT: '#faf8f3',
          soft: '#f2ede2',
        },
        gold: {
          DEFAULT: '#e5bc5b',
          bright: '#f6d98a',
          ink: '#8c600d',
        },
        ink: '#162038',
      },
      fontFamily: {
        display: ['"Fredoka"', '"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
