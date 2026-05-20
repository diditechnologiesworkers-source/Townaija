/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0A192F',
        vibrantYellow: '#FFCC00',
      }
    },
  },
  plugins: [],
}
