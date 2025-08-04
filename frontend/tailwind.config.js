
/** @type {import('tailwindcss').Config} */
export default {
  content: {
    files: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
  },
  theme: {
    extend: {
      fontFamily: {
        'norwester': ['Norwester', 'sans-serif'],
      },
      screens: {
        '3xl': '1920px', 
      },
    },
  },
  plugins: [],
}
