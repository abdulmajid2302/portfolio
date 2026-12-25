/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        velvet: '#0b0a0c',
        plaster: '#f2ede4',
        alabaster: '#f5f0e8',
        espresso: '#1a1715',
        champagne: '#d8b98a',
        ember: '#e86f4a',
        bronze: '#9c6b3f',
        sienna: '#c45335',
      },
    },
  },
  plugins: [],
};
