import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0C0C0C',
        surface: '#171717',
        'surface-elevated': '#1E1E1E',
        'text-primary': '#F5F5F5',
        'text-secondary': '#A0A0A0',
        accent: '#D4FA52',
        border: '#303030',
        'light-section': '#F1F1ED',
        'dark-text': '#111111',
      },
      fontFamily: {
        display: ['Kanit', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        section: '24px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
