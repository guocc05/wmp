import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a12',
        'bg-secondary': '#12121e',
        'bg-tertiary': '#1a1a2e',
        'bg-card': '#1e1e32',
        'map-land': '#2a2a42',
        'map-land-hover': '#3a3a58',
        'map-border': '#3d3d5c',
        'status-working': '#22c55e',
        'status-off': '#3b82f6',
        'status-sleep': '#6b7280',
        'status-lunch': '#f59e0b',
        'status-weekend': '#8b5cf6',
        'accent': '#3b82f6',
        'accent-success': '#22c55e',
        'twilight': '#f59e0b',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans SC', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 8px 30px rgba(0, 0, 0, 0.4)',
        'popup': '0 12px 40px rgba(0, 0, 0, 0.5)',
        'glow': '0 0 20px rgba(59, 130, 246, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config
