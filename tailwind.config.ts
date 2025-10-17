import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lekx: {
          gold: '#FFB800',
          orange: '#FF6B35',
          dark: '#2D2D2D',
          light: '#F5F5F5',
        },
      },
    },
  },
  plugins: [],
}
export default config

