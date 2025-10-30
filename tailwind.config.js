// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
      },
      // For the new animated gradient in Hero
      animation: {
        'gradient-bg': 'gradient-bg 15s ease infinite',
      },
      keyframes: {
        'gradient-bg': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
      },
      // For the new "aura" grid in Features
      backgroundImage: {
        'aura-light': "radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0.1), rgba(255, 255, 255, 0) 70%), repeating-linear-gradient(0deg, #f8fafc 0, #f8fafc 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, #f8fafc 0, #f8fafc 1px, transparent 1px, transparent 32px)",
        'aura-dark': "radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.1), rgba(3, 7, 18, 0) 70%), repeating-linear-gradient(0deg, #1e293b 0, #1e293b 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, #1e293b 0, #1e293b 1px, transparent 1px, transparent 32px)",
      }
    },
  },
  plugins: [],
}