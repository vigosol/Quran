/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      screens: {
        xxl: { min: "1440px", max: "1535px" }, // 1440px ≤ xxl < 1536px
      },
      colors: {
      "theme-orange": "#E6943E",
      "hero-dark": "#152532",
      "dark-blue": "#183B56",
      "text-gray": "#4B5563",
    },
    },
  },
  plugins: [],
};
