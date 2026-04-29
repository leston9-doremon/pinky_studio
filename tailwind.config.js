/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        accent: "#FFD600",
        gold: "#C9A646",
        soft: "#F5F5F5"
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Poppins", "sans-serif"],
        script: ["Allura", "cursive"],
        hand: ["Reenie Beanie", "Bradley Hand", "Segoe Print", "cursive"]
      }
    }
  },
  plugins: []
};
