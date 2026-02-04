/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Landing Page Theme
        primary: '#000000',
        accent: {
          orange: '#f97316',
          blue: '#2563eb',
        },
        surface: '#f8f9fa',
        // Dashboard Theme (Desert Glass)
        silk: '#EEE5D9',
        champagne: '#D2B68A',
        velvet: '#222D52',
        marble: '#E8E4E0',
        pearl: '#FDFFFF',
        onyx: '#000000',
      },
      borderRadius: {
        '4xl': '2.5rem',
        '5xl': '3rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
