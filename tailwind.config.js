/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  future: {
    // Scopes every `hover:` / `group-hover:` / `peer-hover:` utility inside
    // `@media (hover: hover)`. Touchscreens don't have real hover, but
    // without this flag tapping a button/card still triggers `:hover`
    // (and it can stay "stuck" until the next tap elsewhere), which is
    // what caused buttons and cards to visibly flicker/shake on phones.
    // Desktop pointers still match `(hover: hover)` so nothing changes there.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        bg: {
          DEFAULT: '#000000',
          void: '#000000',
          panel: '#030001',
          card: '#050002',
        },
        graphite: {
          DEFAULT: '#121014',
          light: '#1e1a22',
        },
        ruby: {
          DEFAULT: '#C4002B',
          deep: '#6E0018',
          glow: '#FF0033',
          bright: '#FF3355',
          neon: '#FF0A2E',
          ember: '#2A000C',
          blood: '#0C0004',
          flare: '#FF1A45',
        },
        chrome: {
          DEFAULT: '#B8BEC8',
          bright: '#FFFFFF',
          dim: '#5A5E68',
          silver: '#E8ECF2',
        },
        ink: {
          DEFAULT: '#FFFFFF',
          muted: '#B0B0B8',
          faint: '#606068',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"General Sans"', '"Satoshi"', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm':
          '0 0 24px rgba(255, 0, 51, 0.65), 0 0 48px rgba(255, 0, 51, 0.25)',
        'glow-md':
          '0 0 40px rgba(255, 0, 51, 0.75), 0 0 90px rgba(255, 0, 51, 0.35), 0 0 140px rgba(255, 0, 51, 0.12)',
        'glow-lg':
          '0 0 60px rgba(255, 0, 51, 0.85), 0 0 130px rgba(255, 0, 51, 0.45), 0 0 220px rgba(255, 0, 51, 0.18)',
        'glow-xl':
          '0 0 80px rgba(255, 0, 51, 0.95), 0 0 180px rgba(255, 0, 51, 0.55), 0 0 300px rgba(255, 0, 51, 0.22)',
        chrome:
          '0 1px 0 0 rgba(255,255,255,0.45) inset, 0 -1px 0 0 rgba(0,0,0,0.7) inset',
        soft: '0 20px 60px rgba(0, 0, 0, 0.75)',
        'soft-lg': '0 40px 100px rgba(0, 0, 0, 0.8)',
        'inner-glass': 'inset 0 1px 0 0 rgba(255,255,255,0.1)',
        neon:
          '0 0 0 2px rgba(255, 0, 51, 0.7), 0 0 30px rgba(255, 0, 51, 0.55), 0 0 80px rgba(255, 0, 51, 0.25)',
        cinema:
          '0 30px 90px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 0, 51, 0.35), 0 0 60px rgba(255, 0, 51, 0.15)',
      },
      backgroundImage: {
        'radial-fade':
          'radial-gradient(circle at center, rgba(255, 0, 51, 0.45) 0%, rgba(0, 0, 0, 0) 68%)',
        'grid-lines':
          'linear-gradient(rgba(255, 0, 51, 0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 51, 0.012) 1px, transparent 1px)',
        'chrome-sweep':
          'linear-gradient(105deg, transparent 15%, rgba(255,255,255,0.65) 48%, transparent 82%)',
        'flare-streak':
          'linear-gradient(90deg, transparent 0%, rgba(255, 0, 51, 0.55) 45%, rgba(255, 80, 100, 0.35) 55%, transparent 100%)',
        'floor-reflect':
          'linear-gradient(to top, rgba(255, 0, 51, 0.18) 0%, rgba(255, 0, 51, 0.06) 30%, transparent 70%)',
      },
      backgroundSize: {
        grid: '72px 72px',
      },
      animation: {
        float: 'float 5.5s ease-in-out infinite',
        'float-delay': 'float 6.5s ease-in-out 1s infinite',
        'float-delay-2': 'float 7.5s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 2.2s ease-in-out infinite',
        breathe: 'breathe 4s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        shimmer: 'shimmer 2.8s linear infinite',
        'ring-pulse': 'ringPulse 3.2s ease-in-out infinite',
        'energy-pulse': 'energyPulse 3s ease-out infinite',
        'light-sweep': 'lightSweep 8s ease-in-out infinite',
        'flare-breathe': 'flareBreathe 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-22px) translateX(8px)' },
        },
        pulseGlow: {
          '0%, 100%': {
            filter:
              'drop-shadow(0 0 28px rgba(255, 0, 51, 0.6)) drop-shadow(0 0 60px rgba(255, 0, 51, 0.3))',
          },
          '50%': {
            filter:
              'drop-shadow(0 0 55px rgba(255, 0, 51, 0.95)) drop-shadow(0 0 110px rgba(255, 0, 51, 0.5))',
          },
        },
        breathe: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        ringPulse: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        energyPulse: {
          '0%': { opacity: '0.7', transform: 'scale(0.82)' },
          '100%': { opacity: '0', transform: 'scale(1.35)' },
        },
        lightSweep: {
          '0%, 100%': { transform: 'translateX(-120%) skewX(-12deg)', opacity: '0' },
          '45%, 55%': { opacity: '1' },
          '100%': { transform: 'translateX(120%) skewX(-12deg)', opacity: '0' },
        },
        flareBreathe: {
          '0%, 100%': { opacity: '0.35', transform: 'scaleX(0.92)' },
          '50%': { opacity: '0.85', transform: 'scaleX(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
