/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#E0F2FE', // sky-100
          DEFAULT: '#0EA5E9', // sky-500
          dark: '#0284C7', // sky-700
        },
        accent: {
          light: '#FEF9C3', // yellow-100
          DEFAULT: '#FACC15', // yellow-400
          dark: '#EAB308', // yellow-600
        },
        neutral: {
          100: '#F3F4F6', // gray-100
          200: '#E5E7EB', // gray-200
          800: '#1F2937', // gray-800
          900: '#111827', // gray-900
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}