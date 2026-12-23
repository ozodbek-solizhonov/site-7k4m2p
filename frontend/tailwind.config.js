/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sedap: {
          green: '#00B074',
          greenLight: '#E6F7F1',
          dark: '#464255',
          muted: '#A3A3A3'
        }
      }
    }
  },
  plugins: []
};
