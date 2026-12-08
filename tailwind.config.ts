import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "rgb(var(--bg-midnight-rgb) / <alpha-value>)",
        burgundy: "rgb(var(--bg-burgundy-rgb) / <alpha-value>)",
        charcoal: "rgb(var(--bg-charcoal-rgb) / <alpha-value>)",
        ivory: "rgb(var(--bg-ivory-rgb) / <alpha-value>)",
        rose: {
          dusty: "rgb(var(--accent-rose-rgb) / <alpha-value>)",
        },
        gold: {
          champagne: "rgb(var(--accent-gold-rgb) / <alpha-value>)",
        },
        ink: {
          light: "rgb(var(--text-light-rgb) / <alpha-value>)",
          "muted-light": "var(--text-muted-light)",
          dark: "rgb(var(--text-dark-rgb) / <alpha-value>)",
          "muted-dark": "var(--text-muted-dark)",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        script: ["var(--font-la-belle)", "cursive"],
      },
      letterSpacing: {
        editorial: "0.22em",
        chapter: "0.26em",
      },
      transitionTimingFunction: {
        cinema: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
