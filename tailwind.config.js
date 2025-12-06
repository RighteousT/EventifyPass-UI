/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandOrange: "#FF6B01", 
        brandDark: "#353535",   
      },
    },
  },
  plugins: [],
};
