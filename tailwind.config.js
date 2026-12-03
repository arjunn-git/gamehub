/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hub: {
          950: '#030305', // Deep cinematic void
          900: '#07070a', // Primary surface
          850: '#0c0d12', // Elevated panel
          800: '#13141c', // Interactive card
          700: '#1e202d', // Border strong
          600: '#2b2e3f', // Border muted
          500: '#464b63', // Text secondary
          400: '#717897', // Text muted
          300: '#9fa6c4', // Text body
          200: '#d1d5e5', // Text bright
          100: '#ededf5', // Text pure
        },
        electric: {
          cyan: '#00f0ff',
          blue: '#0070f3',
          violet: '#8b5cf6',
          purple: '#b026ff',
          neon: '#39ff14',
          crimson: '#ff0055',
        },
        alpha: {
          'white-5': 'rgba(255, 255, 255, 0.05)',
          'white-8': 'rgba(255, 255, 255, 0.08)',
          'white-12': 'rgba(255, 255, 255, 0.12)',
          'cyan-10': 'rgba(0, 240, 255, 0.1)',
          'cyan-20': 'rgba(0, 240, 255, 0.2)',
          'violet-10': 'rgba(139, 92, 246, 0.1)',
          'violet-20': 'rgba(139, 92, 246, 0.2)',
        }
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.3em',
        'cinematic': '0.15em',
        'tighter-editorial': '-0.04em',
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(0, 240, 255, 0.25)',
        'glow-violet': '0 0 25px rgba(139, 92, 246, 0.25)',
        'glow-dual': '0 0 35px rgba(0, 240, 255, 0.15), 0 0 70px rgba(139, 92, 246, 0.1)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.12)',
        'cinematic-card': '0 20px 40px -15px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
      },
      backdropBlur: {
        'xs': '2px',
        'subtle': '8px',
        'cinematic': '20px',
      },
      backgroundImage: {
        'radial-gradient-vignette': 'radial-gradient(circle at 50% 50%, rgba(13, 14, 20, 0) 0%, rgba(3, 3, 5, 0.85) 75%, #030305 100%)',
        'hero-ambient-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 240, 255, 0.12), rgba(139, 92, 246, 0.06) 50%, transparent 80%)',
        'subtle-mesh': 'linear-gradient(180deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'telemetry-scan': 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
