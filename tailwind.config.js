/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#F5F8F6",
          light: "#FFFFFF",
          lighter: "#EAF1ED",
          border: "#DCE6E1",
        },
        brand: {
          blue: "#176E70",
          amber: "#D9A441",
        },
      },
      boxShadow: {
        soft: "0 12px 35px rgba(28, 65, 57, 0.07)",
      },
    },
  },
  plugins: [],
};
