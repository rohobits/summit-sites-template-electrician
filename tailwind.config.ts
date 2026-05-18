import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./siteConfig.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-bricolage)", '"Helvetica Neue"', "sans-serif"],
        body:    ["var(--font-manrope)",   '"Helvetica Neue"', "sans-serif"],
        mono:    ["var(--font-jetbrains)", "ui-monospace",     "monospace"],
        sans:    ["var(--font-manrope)",   '"Helvetica Neue"', "sans-serif"],
      },
      colors: {
        accent: "var(--accent)",
        ink:    "var(--ink)",
        paper:  "var(--paper)",
      },
      maxWidth: {
        container: "1240px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
