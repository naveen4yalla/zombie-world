/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        biohazard: {
          950: '#04060a',
          900: '#070b12',
          850: '#0a0f18',
          800: '#0e141f',
          700: '#151d2b',
          600: '#1e2938',
        },
        toxic: {
          50: '#f0ffe6',
          100: '#defcbf',
          200: '#c2f78a',
          300: '#a3ee4f',
          400: '#84dd1f',
          500: '#66c40a',
          600: '#4d9c05',
          700: '#3c760c',
        },
        rad: {
          purple: '#a855f7',
          blue: '#38bdf8',
          amber: '#f59e0b',
          red: '#ef4444',
          cyan: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', 'ui-monospace', 'monospace'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        toxic: '0 0 24px -4px rgba(132, 221, 31, 0.45)',
        'toxic-lg': '0 0 48px -8px rgba(132, 221, 31, 0.55)',
        card: '0 8px 32px -12px rgba(0, 0, 0, 0.8)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 12px rgba(132,221,31,0.5))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 28px rgba(132,221,31,0.9))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
        gridDrift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '48px 48px' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        scanline: 'scanline 6s linear infinite',
        shake: 'shake 0.5s ease-in-out',
        gridDrift: 'gridDrift 12s linear infinite',
      },
    },
  },
  plugins: [],
}
