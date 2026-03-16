/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#c84b11',
          ember:  '#e8622a',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Heebo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 24px rgba(200,75,17,0.45), 0 0 48px rgba(200,75,17,0.15)',
        'glow-red':    '0 0 24px rgba(127,29,29,0.5)',
        'glow-blue':   '0 0 24px rgba(30,58,138,0.5)',
        'glow-amber':  '0 0 24px rgba(120,53,15,0.5)',
      },
    },
  },
  plugins: [],
}
