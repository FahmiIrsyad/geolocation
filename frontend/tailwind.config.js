/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d1a16",
        sand: "#f7efe4",
        clay: "#d7b68c",
        ember: "#b1563c"
      },
      fontFamily: {
        display: ["\"DM Serif Display\"", "serif"],
        body: ["\"Space Grotesk\"", "sans-serif"]
      }
    }
  },
  plugins: []
};
