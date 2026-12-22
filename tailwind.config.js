/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff5f8',
          100: '#ffe4ef',
          200: '#ffcade',
          300: '#ffa0c3',
          400: '#ff6ba3',
          500: '#f44385',
        },
        lavender: {
          50: '#f7f3ff',
          100: '#efe7ff',
          200: '#e0d2ff',
          300: '#c8aeff',
          400: '#aa80ff',
          500: '#8b5cf6',
        },
        plum: {
          700: '#5b3a68',
          800: '#45284f',
          900: '#2f1938',
        },
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      boxShadow: {
        dreamy: '0 12px 40px -12px rgba(244, 114, 182, 0.28), 0 8px 24px -10px rgba(167, 139, 250, 0.22)',
        glow: '0 0 30px rgba(255, 160, 195, 0.45), 0 0 60px rgba(200, 174, 255, 0.3)',
        soft: '0 6px 24px -6px rgba(139, 92, 246, 0.14)',
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.04)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
      },
    },
  },
  plugins: [],
}
