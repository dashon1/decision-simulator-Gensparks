import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        card: '#1e293b',
        'card-hover': '#253348',
        accent: '#3b82f6',
        'accent-light': '#60a5fa',
        'accent-dark': '#2563eb',
      },
    },
  },
  plugins: [],
};

export default config;
