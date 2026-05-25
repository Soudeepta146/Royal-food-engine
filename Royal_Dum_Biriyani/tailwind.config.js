/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Make sure this line is exactly like this
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          bg: '#FDF8F1',
          gold: '#B47B25',
          goldDark: '#8C5E1B',
          dark: '#2A1A0A',
          accent: '#E6D5B8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}