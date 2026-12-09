/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Bold brand blocks, from the logo
        brand: {
          navy: '#0e2341',
          deep: '#091a31',
          blue: '#1c62b0',
          green: '#5cae3e',
          greenInk: '#2f7a34',
          paper: '#f3efe6',
          bone: '#e9e3d6',
          studio: '#072b55',
        },
        // Working-paper palette: warm paper, navy ink, one green from the logo
        paper: {
          DEFAULT: '#f7f4ee',
          card: '#fdfbf7',
          sheet: '#fffdf9',
          raised: '#efe9df',
        },
        ink: {
          DEFAULT: '#12243a',
          soft: '#4a586a',
          muted: '#636e7d',
          night: '#0c1a2b',
        },
        night: {
          text: '#eee9df',
          soft: '#b0b8c3',
          muted: '#8c97a5',
          raised: '#132538',
        },
        leaf: {
          DEFAULT: '#2f7a34',
          dark: '#26652a',
          light: '#8ccc7e',
        },
        // Older palette, still used by the header editor
        navy: {
          50: '#eef6fb',
          100: '#dbecf6',
          200: '#b2d6ec',
          300: '#82b9de',
          400: '#4f97c9',
          500: '#2f77ae',
          600: '#215d8c',
          700: '#1b4a70',
          800: '#163a5a',
          900: '#102a43',
          950: '#0a1c2e',
        },
        gold: {
          50: '#eef8ec',
          100: '#d8eed2',
          200: '#b1dda8',
          300: '#87c978',
          400: '#60b850',
          500: '#489c3d',
          600: '#3a7c32',
          700: '#2f6329',
          800: '#254e21',
          900: '#1d3c1a',
        },
        cream: {
          50: '#fffefa',
          100: '#f8f6ef',
          200: '#ece7da',
          300: '#d8d0bd',
          400: '#b9ad96',
          500: '#988a70',
        },
      },
      fontFamily: {
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18, 36, 58, 0.05)',
        sheet: '0 1px 2px rgba(18, 36, 58, 0.04), 0 12px 32px rgba(18, 36, 58, 0.08)',
        lift: '0 8px 24px rgba(18, 36, 58, 0.08)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
