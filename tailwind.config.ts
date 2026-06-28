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
        primary: {
          DEFAULT: "#E01560",
          50: "#fff0f4",
          100: "#ffe0e9",
          200: "#ffc6d8",
          300: "#ff9bb8",
          400: "#ff5f8d",
          500: "#ff2d6a",
          600: "#e8174f",
          700: "#c4103f",
          800: "#a3133a",
          900: "#8a1437",
          foreground: "#ffffff",
        },
        rose: {
          pale: "#FFF0F5",
          soft: "#FFE0EC",
          primary: "#E01560",
          dark: "#B01048",
          light: "#FF4D80",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0,0,0,0.07), 0 10px 20px -2px rgba(0,0,0,0.04)",
        card: "0 1px 3px 0 rgba(0,0,0,0.05), 0 4px 12px 0 rgba(0,0,0,0.06)",
        glow: "0 0 20px rgba(224,21,96,0.15)",
        pink: "0 4px 20px rgba(224,21,96,0.25)",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #E01560 0%, #FF4D80 100%)",
        "gradient-hero": "linear-gradient(135deg, #fff0f4 0%, #ffffff 60%, #fff0f4 100%)",
        "gradient-dark": "linear-gradient(135deg, #E01560 0%, #B01048 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
