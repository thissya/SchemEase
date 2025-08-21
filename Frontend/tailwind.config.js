const { default: Header } = require("./src/components/layout/Header");

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
  inter: ['Inter', 'sans-serif'],
  kurale: ['Kurale', 'serif'],
},
      colors: {
        primary: '#008083',
        secondary: '#003D3F',
        accent: '#008080',
      },
      colors: {
        primary: '#3CFFE2',
        secondary: '#006264',
        accent: '#289489',
      }
    },
  },
  plugins: [],
};