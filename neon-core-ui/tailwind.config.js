/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00AEEF",
        background: "#0F0F0F",
        surface: "#18181B",
        card: "#1E1E22",
      },

      boxShadow: {
        neon: "0 0 20px rgba(0,174,239,0.35)",
      },
    },
  },
  plugins: [],
}