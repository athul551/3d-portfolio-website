import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505",
          900: "#0a0a0b",
          800: "#101012",
          700: "#17171a",
          600: "#212126",
        },
        gold: {
          DEFAULT: "#d4af37",
          50: "#fbf6e3",
          100: "#f6ecc4",
          200: "#f0dd97",
          300: "#e9cb6a",
          400: "#dcb44a",
          500: "#d4af37",
          600: "#b8922a",
          700: "#8f6f1f",
          800: "#6b521a",
          900: "#473614",
        },
        champagne: "#f7e7c4",
        platinum: "#e9e7e2",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.35em",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #f7e7c4 0%, #d4af37 35%, #8f6f1f 60%, #f0dd97 100%)",
        "gold-sheen":
          "linear-gradient(110deg, transparent 25%, rgba(247,231,196,0.55) 50%, transparent 75%)",
        "radial-gold":
          "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 60%)",
      },
      boxShadow: {
        gold: "0 0 40px -8px rgba(212,175,55,0.45)",
        "gold-soft": "0 0 80px -20px rgba(212,175,55,0.35)",
        glass: "0 8px 40px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "pulse-gold": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        "pulse-gold": "pulse-gold 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
