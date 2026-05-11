/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#05152e",
        foreground: "#f1f5f9",
        primary: {
          DEFAULT: "#0e2941",
          dark: "#03101f",
          light: "#1a3a5c",
        },
        accent: {
          DEFAULT: "#f97316",
          dark: "#ea580c",
          muted: "#fb923c",
        },
        brand: {
          teal: "#0ea5e9",
          muted: "#8aa4be",
          warm: "#fbbf24",
          blue: "#3b82f6",
        },
        card: {
          DEFAULT: "#0c2236",
          border: "#1a3a5c",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "sans-serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        shimmer: "shimmer 2s linear infinite",
        "heat-pulse": "heat-pulse 5s ease-in-out infinite",
        "heat-pulse-slow": "heat-pulse 8s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        shimmer: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        "heat-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
}
