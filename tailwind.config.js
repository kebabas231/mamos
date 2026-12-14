/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { skywash: '#e8f5fc', navy: '#173b61', bluegray: '#7898b4', ice: '#f7fbfe' }, fontFamily: { display: ['Cormorant Garamond', 'Georgia', 'serif'], sans: ['Inter', 'Arial', 'sans-serif'] } } },
  plugins: [],
}
