import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          light: "#F3DF95",
          DEFAULT: "#D4AF37",
          dark: "#AA8413",
        },
        plum: {
          dark: "#12030D",
          DEFAULT: "#2D0B1E",
          light: "#461C33",
        },
        roseGold: {
          light: "#F8ECEB",
          DEFAULT: "#DDA7A5",
          dark: "#B56C6A",
        },
        beige: {
          light: "#FCF8F5",
          DEFAULT: "#FAF4EF",
          dark: "#EDE4DC",
        },
        premium: {
          black: "#1C0513",
          white: "#FFFFFF",
        }
      },
      fontFamily: {
        elegant: ["var(--font-elegant)", "serif"],
        modern: ["var(--font-modern)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
