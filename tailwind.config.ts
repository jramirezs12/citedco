import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta acorde al logo CITEDCO: azul (rol oscuro, antes "navy")
        navy: {
          50: '#eef2f9',
          100: '#d4ddef',
          200: '#a9bbdf',
          300: '#7e99cf',
          400: '#5377bf',
          500: '#3a5fa8',
          600: '#32559b',
          700: '#294680',
          800: '#1f3563',
          900: '#18294d',
          950: '#0f1a31',
        },
        // Verde de marca (acento, antes "gold"). Tono profundizado para que
        // el texto blanco en botones tenga contraste suficiente.
        gold: {
          400: '#7bbf3a',
          500: '#5fa82d',
          600: '#4c8a22',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
