/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#1A1F2B',
          100: '#2A3040',
          200: '#3D4559',
          300: '#535C72',
          400: '#6B758C',
          500: '#858FA6',
          600: '#A0A8BA',
          700: '#BCC2D0',
          800: '#D5D9E3',
          900: '#EDEFF3',
          950: '#F8F8FA',
        },
        gold: {
          50:  '#FDF8ED',
          100: '#F9ECC9',
          200: '#F0D694',
          300: '#E4BA5F',
          400: '#D4AF37',
          500: '#C9A84C',
          600: '#B8952E',
          700: '#9A7A22',
          800: '#7D631B',
          900: '#5F4B14',
        },
        cream: {
          50:  '#FDFCF8',
          100: '#FAF7EE',
          200: '#F5F0E2',
          300: '#EDE5CC',
          400: '#E0D4B0',
          500: '#D4C49A',
        },
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['Sora', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(160deg, #F8F8FA 0%, #F3F1EE 30%, #EDEFF3 60%, #F8F8FA 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #D4AF37 50%, #E4BA5F 100%)',
        'navy-gradient': 'linear-gradient(160deg, #EDEFF3 0%, #F3F1EE 50%, #F8F8FA 100%)',
        'cream-gradient': 'linear-gradient(160deg, #FDF8ED 0%, #FAF7EE 50%, #F5F0E2 100%)',
        'light-dots': 'radial-gradient(circle, rgba(26,31,43,0.06) 1.5px, transparent 1.5px)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-delay': 'float 8s ease-in-out 2s infinite',
        'pulse-slow':  'pulse 6s ease-in-out infinite',
        'spin-slow':   'spin 25s linear infinite',
        'shimmer':     'shimmer 3s ease-in-out infinite',
        'fade-in':     'fadeIn 0.6s ease-out forwards',
        'slide-up':    'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'premium':       '0 4px 24px rgba(0, 0, 0, 0.06)',
        'premium-lg':    '0 8px 40px rgba(0, 0, 0, 0.08)',
        'gold':          '0 0 20px rgba(201, 168, 76, 0.15)',
        'gold-lg':       '0 0 40px rgba(201, 168, 76, 0.2)',
        'card':          '0 2px 12px rgba(0, 0, 0, 0.04)',
        'card-hover':    '0 12px 40px rgba(0, 0, 0, 0.08)',
        'navy-glow':     '0 0 30px rgba(83, 92, 114, 0.15)',
      },
    },
  },
  plugins: [],
}
