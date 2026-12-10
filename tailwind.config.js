/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        royal: { DEFAULT: "#1d4ed8", light: "#3b82f6", dark: "#1e3a8a" },
        navy: { DEFAULT: "#0b1f3a", light: "#15345c" },
        gold: { DEFAULT: "#f4b400", light: "#fde68a", dark: "#b45309" },
        growth: { DEFAULT: "#15803d", light: "#dcfce7" }
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        premium: "0 20px 50px -20px rgba(11,31,58,.28)",
        card: "0 10px 30px -12px rgba(11,31,58,.18)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 20% 20%, rgba(244,180,0,.18), transparent 45%), radial-gradient(circle at 80% 10%, rgba(59,130,246,.25), transparent 45%)"
      }
    }
  },
  plugins: []
}