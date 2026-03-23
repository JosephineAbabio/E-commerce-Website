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
          50: "#f0f4ff",
          100: "#e0e8ff",
          200: "#c7d5ff",
          300: "#a8bfff",
          400: "#7fa3ff",
          500: "#5b81f5",
          600: "#3b5bef",
          700: "#2941d6",
          800: "#1e2fa3",
          900: "#13207a",
        },
        accent: {
          50: "#fff5f0",
          100: "#ffe5d5",
          300: "#fea366",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
        }
      },
      boxShadow: {
        glow: "0 10px 30px rgba(59, 91, 245, 0.25)",
        "card-hover": "0 20px 40px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
}
