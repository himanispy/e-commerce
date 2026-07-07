/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter:  ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8',
          400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46',
          800: '#27272a', 900: '#18181b',
        },
        brand: {
          50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc',
          400: '#e879f9', 500: '#d946ef', 600: '#c084fc', 700: '#a855f7',
          800: '#9333ea', 900: '#7e22ce',
        },
        neutral: {
          50: '#fafafa', 100: '#f5f5f5', 150: '#ededed', 200: '#e5e5e5',
          250: '#d9d9d9', 300: '#d4d4d4', 350: '#bdbdbd', 400: '#a3a3a3',
          450: '#8a8a8a', 500: '#737373', 550: '#5c5c5c', 600: '#525252',
          700: '#404040', 800: '#262626', 850: '#1a1a1a', 900: '#171717',
          950: '#0a0a0a',
        },
        zinc: {
          50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8',
          400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46',
          750: '#363640', 800: '#27272a', 850: '#1e1e21', 855: '#1c1c1f',
          900: '#18181b', 950: '#09090b', 955: '#060608',
        },
        red: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5',
          400: '#f87171', 500: '#ef4444', 600: '#dc2626', 650: '#c81e1e',
          700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a',
        },
        purple: {
          50: '#faf5ff', 55: '#f5eeff', 100: '#f3e8ff', 200: '#e9d5ff',
          300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea',
          650: '#7e22ce', 700: '#7c3aed', 800: '#6d28d9', 900: '#4c1d95',
          950: '#2e1065', 955: '#1a0a3c',
        },
        pink: {
          50: '#fdf2f8', 100: '#fce7f3', 200: '#fbcfe8', 300: '#f9a8d4',
          400: '#f472b6', 500: '#ec4899', 600: '#db2777', 700: '#be185d',
          800: '#9d174d', 900: '#831843', 955: '#3b0a24',
        },
        teal: {
          50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4',
          400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e',
          800: '#115e59', 900: '#134e4a', 955: '#0a2e2a',
        },
        orange: {
          50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74',
          400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c',
          800: '#9a3412', 900: '#7c2d12', 955: '#3c1006',
        },
      },
      animation: {
        'fade-in':      'fadeIn 0.4s ease-out both',
        'slide-up':     'slideUp 0.45s cubic-bezier(0.22,1,0.36,1) both',
        'slide-down':   'slideDown 0.35s cubic-bezier(0.22,1,0.36,1) both',
        'slide-left':   'slideLeft 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'slide-right':  'slideRight 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'scale-up':     'scaleUp 0.35s cubic-bezier(0.22,1,0.36,1) both',
        'float':        'float 3s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 2s ease-in-out infinite',
        'spin-slow':    'spin-slow 8s linear infinite',
        'marquee':      'marqueeLTR 28s linear infinite',
        'shimmer':      'shimmer 1.6s ease-in-out infinite',
        'border-pulse': 'borderPulse 1.8s ease-in-out infinite',
        'count-up':     'countUp 0.5s ease-out both',
      },
      keyframes: {
        fadeIn:      { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:     { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown:   { from: { opacity: '0', transform: 'translateY(-16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideLeft:   { from: { opacity: '0', transform: 'translateX(32px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideRight:  { from: { opacity: '0', transform: 'translateX(-32px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        scaleUp:     { from: { opacity: '0', transform: 'scale(0.92)' }, to: { opacity: '1', transform: 'scale(1)' } },
        float:       { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseGlow:   { '0%, 100%': { boxShadow: '0 0 0 0 rgba(147,51,234,0)' }, '50%': { boxShadow: '0 0 20px 4px rgba(147,51,234,0.25)' } },
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        marqueeLTR:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer:     { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        borderPulse: { '0%, 100%': { borderColor: 'rgb(147,51,234)' }, '50%': { borderColor: 'rgba(147,51,234,0.3)' } },
        countUp:     { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      boxShadow: {
        'glow-purple': '0 0 24px 4px rgba(147,51,234,0.2)',
        'glow-pink':   '0 0 24px 4px rgba(236,72,153,0.18)',
        'card':        '0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)',
        'card-hover':  '0 8px 32px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)',
        'premium':     '0 4px 24px rgba(147,51,234,0.15), 0 1px 2px rgba(0,0,0,0.05)',
        'inner-sm':    'inset 0 1px 2px rgba(0,0,0,0.06)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'spring':       'cubic-bezier(0.22, 1, 0.36, 1)',
        'bounce-in':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-out-expo':'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}
