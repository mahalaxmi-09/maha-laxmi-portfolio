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
        luxury: {
          black: '#03000a',      // Near absolute black with purple tint
          dark: '#0a0518',       // Sleek dark space background
          purple: '#190d30',     // Premium deep violet
          neon: '#a855f7',       // Futuristic bright purple
          glow: '#c084fc',       // High visibility glow violet
          accent: '#e9d5ff',     // Bright highlight purple
        }
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 8s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(15px) rotate(-2deg)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 5px rgba(168, 85, 247, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.8))' },
        }
      }
    },
  },
  plugins: [],
}
