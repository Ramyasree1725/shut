/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: "#070913",
          surface: "#0d1224",
          card: "#121830",
          border: "#1f2947",
          purple: "#8b5cf6",
          violet: "#a855f7",
          blue: "#38bdf8",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        neon: "0 0 24px rgba(139, 92, 246, 0.25)",
        blueNeon: "0 0 24px rgba(56, 189, 248, 0.2)",
      },
    },
  },
  plugins: [],
};
