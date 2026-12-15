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
        brand: {
          gold:    '#D4AF37',
          goldhot: '#FFD700',
          red:     '#DC2626',
          reddeep: '#B91C1C',
          dark:    '#0F0A05',
          darker:  '#080500',
          card:    '#1A0E00',
          border:  '#7A4A00',
          glow:    '#FFB800',
          text:    '#FDE68A',
          muted:   '#92400E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':  'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(212,175,55,0.4) 0%, transparent 70%)',
        'card-gradient':  'linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(220,38,38,0.05) 100%)',
        'glow-gradient':  'radial-gradient(circle at center, rgba(255,184,0,0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(212,175,55,0.3)',
        'glow-md': '0 0 30px rgba(212,175,55,0.4)',
        'glow-lg': '0 0 60px rgba(212,175,55,0.5)',
        'card':    '0 4px 24px rgba(0,0,0,0.5)',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'slide-up':   'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212,175,55,0.3)' },
          '50%':      { boxShadow: '0 0 30px rgba(212,175,55,0.6)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
