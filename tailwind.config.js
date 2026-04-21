/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        accent: '#243A5E',   // Midnight Blue — name, active nav, tags
        page: '#EDF4FA',     // Cloud Blue — page background
        card: '#F5F9FD',     // near-white blue — card surfaces
        navy: '#243A5E',     // Midnight Blue — primary text
        muted: '#5F86A6',    // Dusty Denim — secondary text
        subtle: '#8FB6D8',   // Calm Ocean — faded text (hello, dates)
        border: '#C7E3F3',   // Powder Sky — borders
        tag: '#D6EAF5',      // light blue — tag backgrounds
      },
    },
  },
  plugins: [],
}
