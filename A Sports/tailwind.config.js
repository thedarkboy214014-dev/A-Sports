/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonBlue: '#00f3ff',
        neonCrimson: '#ff003c',
        darkBg: '#050510',
        glassBg: 'rgba(5, 5, 16, 0.6)',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        audiowide: ['Audiowide', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
