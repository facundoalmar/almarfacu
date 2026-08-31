/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        almar: {
          bg: 'var(--bg-main)',
          card: 'var(--bg-card)',
          border: 'var(--border-color)',
          text: 'var(--text-main)',
          muted: 'var(--text-muted)',
          accent: 'var(--accent-color)',
          dark: 'var(--bg-main)',
          cream: 'var(--text-main)'
        }
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        heading: ['Dela Gothic One', 'cursive', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
}





