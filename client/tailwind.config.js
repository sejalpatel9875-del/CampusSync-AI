/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0b0f19",
          navy: "#0f172a",
          cyan: "#06b6d4",
          purple: "#7c3aed",
        },
      },
    },
  },
  plugins: [],
}
