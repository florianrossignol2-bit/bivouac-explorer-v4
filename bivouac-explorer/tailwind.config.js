/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef8f2",
          100: "#d7efe0",
          200: "#b2dfc4",
          300: "#7ec89e",
          400: "#4aac77",
          500: "#278e5c",
          600: "#1b7148",
          700: "#175a3b",
          800: "#154832",
          900: "#133b2a"
        },
        sand: {
          50: "#fbf8ef",
          100: "#f4edd8",
          200: "#e8d8ad",
          300: "#d9bd7d",
          400: "#cda257",
          500: "#bf873c"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 46, 32, 0.12)",
        glow: "0 15px 40px rgba(39, 142, 92, 0.22)"
      },
      backgroundImage: {
        "outdoor-gradient": "radial-gradient(circle at top left, rgba(74,172,119,.28), transparent 35%), linear-gradient(135deg, #123B2A 0%, #0F261E 55%, #111817 100%)"
      }
    }
  },
  plugins: []
};
