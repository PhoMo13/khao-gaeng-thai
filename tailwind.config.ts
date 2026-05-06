import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        background: '#0f0f0f',
        surface: '#1a1a1a',
        'surface-2': '#242424',
        foreground: '#f5f5f5',
        muted: '#888888',
        primary: '#e8b84b',
        accent: '#c8392b',
        'gold-border': 'rgba(232, 184, 75, 0.15)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'ui-serif', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config
