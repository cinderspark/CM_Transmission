import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: "#0a0b0d",
          900: "#111318",
          800: "#1a1d24",
          700: "#252a33",
        },
        safety: {
          orange: "#ff6b1a",
          "orange-dim": "#cc5500",
        },
        electric: {
          blue: "#00b4ff",
          "blue-dim": "#0088cc",
        },
        metallic: {
          100: "#e8eaed",
          200: "#c4c9d1",
          300: "#9aa3b0",
          400: "#6b7585",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        hyper: "0.2em",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 107, 26, 0.35)",
        "glow-blue": "0 0 40px rgba(0, 180, 255, 0.3)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
