import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0E1726',
        paper: '#FAF8F4',
        surface: '#FFFFFF',
        stone: '#5B6472',
        line: '#E7E3DB',
        accent: {
          DEFAULT: '#D9731A',
          text: '#A25008', // 5.3:1+ AA contrast on #FAF8F4 and #FFFFFF
        },
        indigoDeep: '#0B1A33',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'var(--font-sans-hi)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'var(--font-serif-hi)', 'Georgia', 'serif'],
        serifHi: ['var(--font-serif-hi)', 'serif'],
        sansHi: ['var(--font-sans-hi)', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1280px',
      },
      borderRadius: {
        card: '12px',
        panel: '16px',
        input: '12px',
      },
      spacing: {
        sectionMobile: '64px',
        sectionDesktop: '96px',
      },
    },
  },
  plugins: [],
};

export default config;
