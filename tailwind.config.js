/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2B1B16",
          secondary: "#F6E6D9",
          accent: "#E0B252",
          blush: "#F9E8ED",
          cream: "#FFF9F3",
          charcoal: "#1F1C1A",
        },
      },
      fontFamily: {
        primary: ['"Nunito Sans"', 'sans-serif'],
        accent: ['"Italianno"', 'cursive'],
        display: ['"EB Garamond"', 'serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "1.5rem",
          md: "2rem",
          lg: "2.5rem",
          xl: "3rem",
        },
        screens: {
          md: "820px",
          lg: "1040px",
          xl: "1180px",
          "2xl": "1320px",
        },
      },
    },
  },
  plugins: [],
}

