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
          DEFAULT: "#4a3728", // Coffee/Bread brown
          light: "#6b5442",
          dark: "#2d2118",
        },
        accent: {
          DEFAULT: "#d4a373", // Golden crust
          light: "#faedcd",
          dark: "#bc8a5f",
        },
        warm: {
          50: "#fefae0",
          100: "#faedcd",
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
