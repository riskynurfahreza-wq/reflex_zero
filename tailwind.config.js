/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FAFAFD",
          100: "#F7F5FC",
          200: "#EEEDFE",
        },
        brand: {
          100: "#EEEDFE",
          200: "#CECBF6",
          600: "#3C3489",
          700: "#2F2A6E",
          900: "#26215C",
        },
        accent: {
          100: "#FCF3DC",
          400: "#EF9F27",
          600: "#854F0B",
        },
        sky: {
          100: "#E9F1FA",
          400: "#5C8FC2",
          600: "#3A6690",
        },
        clay: {
          100: "#F8E9E1",
          400: "#C97A56",
          600: "#9C5636",
        },
        ink: "#26215C",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'General Sans'", "'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "18px",
      },
    },
  },
  plugins: [],
};
