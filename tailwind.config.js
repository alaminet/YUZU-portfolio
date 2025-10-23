/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    colors: {
      white: "#FAFAFA",
      "old-gray": "#A7A7A7",
      black: "#383838",
      red: "#F46B5B",
      yellow: "#FFD687",
      purple: "#BB6BD9",
      blue: "#2D9CDB",
      gray: "rgb(107 114 128)",
    },
    screens: {
      xs: "350px",
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      "2xl": "1400px",
    },
    fontFamily: {
      montserrat: ["Montserrat", "sans-serif"],
    },
    extend: {},
  },
  plugins: [],
};
