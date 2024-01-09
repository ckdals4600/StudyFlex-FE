/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      sm: "430px",
      md: "768px",
    },
    extend: {
      colors: {
        mainColor: "#B4E42A",
        subColor: "#D4FF59",
        errorColor: "#FC2828",
        grayColor1: "#BCBDC1",
        grayColor2: "#D9D9D9",
      },
    },
  },
  plugins: [require("daisyui")],
};
