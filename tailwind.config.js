/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        pharma: {
          primary: '#1e3a5f',
          accent: '#059669',
          warning: '#d97706',
          danger: '#dc2626',
          surface: '#f1f5f9',
          muted: '#64748b',
          sidebar: '#0f1d36',
          'sidebar-hover': '#162847',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(30, 58, 95, 0.15)',
        'glow-blue': '0 0 15px rgba(37, 99, 235, 0.2)',
      },
    },
  },
  plugins: [],
}
