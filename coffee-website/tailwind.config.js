/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          dark: "#3B2418",
          brown: "#6F4E37",
          cream: "#F5EBDD",
          light: "#FFF9F1",
        },
      },
    },
  },
  plugins: [],
};