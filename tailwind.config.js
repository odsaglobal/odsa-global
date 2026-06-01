/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          900: '#0A0D1A',
          800: '#0D1123',
          700: '#111827',
          600: '#1A2035',
          500: '#1E2745',
        },
        brand: {
          cyan: '#06B6D4',
          purple: '#8B5CF6',
          pink: '#EC4899',
          lime: '#84CC16',
          indigo: '#6366F1',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #06B6D4, #8B5CF6, #EC4899)',
        'gradient-brand-alt': 'linear-gradient(135deg, #8B5CF6, #EC4899, #84CC16)',
        'gradient-dark': 'linear-gradient(180deg, #0A0D1A 0%, #0D1123 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.05))',
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(99,102,241,0.3) 0%, transparent 60%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient-shift': 'gradient-shift 4s ease infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 30px rgba(6, 182, 212, 0.3)',
        'glow-purple': '0 0 30px rgba(139, 92, 246, 0.3)',
        'glow-pink': '0 0 30px rgba(236, 72, 153, 0.3)',
        'glow-brand': '0 0 60px rgba(99, 102, 241, 0.2), 0 0 120px rgba(6, 182, 212, 0.1)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 48px rgba(0,0,0,0.6), 0 0 30px rgba(99,102,241,0.2)',
      },
    },
  },
  plugins: [],
}
