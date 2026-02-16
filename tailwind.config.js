/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"   // <— Angular templates
  ],
  theme: {
    extend: {
      colors: {
        linkopia: {
          primary: '#14a800',     // Upwork green386641
          primaryDark: '#108a00',
          secondary: '#e5e7eb',   // silver/gray
          dark: '#001e00',
        }
      },
    },
  },
  plugins: [],
}
