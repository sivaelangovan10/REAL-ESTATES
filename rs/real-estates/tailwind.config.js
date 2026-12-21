/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F1E8',
        sand: '#E8E1CF',
        ink: '#0A0A0A',
        stone: '#5F5A50',
        line: '#D9D2C0',
        gold: { DEFAULT: '#B79A5B', deep: '#7D6430', light: '#DCCB9F' },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Didot', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { wordmark: '0.32em' },
    },
  },
  plugins: [],
};
