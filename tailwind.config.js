/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        headings: ["Outfit", "sans-serif"],
      },
      colors: {
        sports: {
          navy: "#0f172a", // Background
          card: "#1e293b", // Card base
          accent: "#22d3ee", // Cyan/Electric
          success: "#4ade80", // Neon Green
          text: "#f8fafc", // Text Light
          muted: "#94a3b8", // Text Muted
        },
      },
    },
  },
  plugins: [],
};
