/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef3ff",
          100: "#dbe7ff",
          200: "#b8d0ff",
          300: "#94b8ff",
          400: "#6fa1ff",
          500: "#4b89ff",
          600: "#3c6ed6",
          700: "#2d54ad",
          800: "#1e3a84",
          900: "#10215b",
        }
      },
      boxShadow: {
        soft: "0 1px 2px 0 rgb(0 0 0 / 0.05), 0 10px 25px -5px rgb(0 0 0 / 0.08)",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial",
          "Apple Color Emoji", "Segoe UI Emoji"
        ]
      }
    },
  },
  plugins: [],
}
