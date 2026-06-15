/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b', // neutral-950
        surface: '#171717',    // neutral-900
        'surface-hover': '#262626', // neutral-800
        accent: {
          DEFAULT: '#10B981', // Emerald 500
          hover: '#059669',   // Emerald 600
          glow: 'rgba(16, 185, 129, 0.15)',
        },
        text: {
          primary: '#FAFAFA',   // neutral-50
          secondary: '#A3A3A3', // neutral-400
          muted: '#525252',     // neutral-600
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
