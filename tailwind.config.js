/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f5f0eb", // Warm sand
        foreground: "#18181b",
        primary: {
          DEFAULT: "#ea580c",
          dark: "#c2410c",
        },
        card: {
          DEFAULT: "#faf7f4", // Warm off-white
          border: "#e7e0d8", // Warm border
        },
        warm: {
          50: "#faf7f4",
          100: "#f5f0eb",
          200: "#ece4db",
          300: "#e0d4c8",
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        shimmer: "shimmer 2s linear infinite",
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
      },
    },
  },
  plugins: [],
}
