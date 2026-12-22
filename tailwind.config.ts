import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#FAFAFA",
          pure: "#FFFFFF",
          card: "#FFFFFF",
          subtle: "#F4F4F5",
        },
        primary: {
          DEFAULT: "#111111",
          hover: "#1A1A1A",
        },
        secondary: {
          DEFAULT: "#666666",
          light: "#888888",
        },
        border: {
          DEFAULT: "#EAEAEA",
          dark: "#D4D4D8",
        },
        accent: {
          DEFAULT: "#0057FF",
          hover: "#0048D9",
          light: "#E6EEFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-general-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-general-sans)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 4px 12px -2px rgba(0, 0, 0, 0.02)",
        card: "0 8px 30px rgba(0, 0, 0, 0.04)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.06)",
        glow: "0 0 40px -10px rgba(0, 87, 255, 0.25)",
      },
      animation: {
        "float": "float 8s ease-in-out infinite",
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "marquee": "marquee 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(1deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
