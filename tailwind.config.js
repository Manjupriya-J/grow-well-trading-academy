/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#FDF6DC',
          200: '#FAE9A8',
          300: '#F5D78E',
          400: '#E8C060',
          500: '#D4A017',
          600: '#B8860B',
          700: '#9A6F00',
          800: '#7A5500',
        },
        forest: {
          700: '#194D34',
          800: '#0F2D1F',
          900: '#081A12',
        },
        charcoal: {
          600: '#3A3A3A',
          700: '#2D2D2D',
          800: '#1A1A1A',
          850: '#141414',
          900: '#0D0D0D',
          950: '#080808',
        },
        cream: {
          50:  '#FDFAF3',
          100: '#F8F3E3',
          200: '#F0E8CC',
        },
        surface: {
          DEFAULT: '#111111',
          raised:  '#161616',
          overlay: '#1C1C1C',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', '"Helvetica Neue"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      backgroundImage: {
        'gold-gradient':       'linear-gradient(135deg, #C8960F 0%, #F5D78E 45%, #B8860B 100%)',
        'gold-gradient-soft':  'linear-gradient(135deg, #D4A017 0%, #F0D080 100%)',
        'dark-gradient':       'linear-gradient(160deg, #0D0D0D 0%, #12271A 100%)',
        'hero-gradient':       'linear-gradient(145deg, #060E09 0%, #0C2018 45%, #111111 100%)',
        'card-gradient':       'linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        'shimmer-gold':        'linear-gradient(90deg, transparent 0%, rgba(212,160,23,0.15) 50%, transparent 100%)',
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float 9s ease-in-out infinite',
        'pulse-slow':   'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'shimmer':      'shimmer 2.4s linear infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'spin-slow':    'spin 20s linear infinite',
        'border-spin':  'borderSpin 4s linear infinite',
        'slide-up':     'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':      'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(212,160,23,0.2)' },
          '50%':     { boxShadow: '0 0 50px rgba(212,160,23,0.5)' },
        },
        borderSpin: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '400% 50%' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
      boxShadow: {
        'gold':      '0 0 28px rgba(212,160,23,0.28), 0 4px 16px rgba(0,0,0,0.4)',
        'gold-lg':   '0 0 60px rgba(212,160,23,0.40), 0 8px 32px rgba(0,0,0,0.5)',
        'gold-glow': '0 0 80px rgba(212,160,23,0.20)',
        'glass':     '0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
        'card':      '0 24px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)',
        'card-hover':'0 32px 80px rgba(0,0,0,0.65), 0 0 48px rgba(212,160,23,0.18), inset 0 1px 0 rgba(255,255,255,0.06)',
        'inner-gold':'inset 0 1px 0 rgba(212,160,23,0.15)',
        'pressed':   'inset 0 2px 8px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.75rem',
      },
      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth':     'cubic-bezier(0.4, 0, 0.2, 1)',
        'expo-out':   'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
      },
      backdropBlur: {
        xs: '4px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
};