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
        navy: "#16293D",
        "navy-soft": "#1F3A55",
        paper: "#F3F0E9",
        surface: "#FBFAF6",
        scrub: "#3E6B5A",
        "scrub-deep": "#345A4C",
        brass: "#A9823C",
        ink: "#1A1F26",
        hairline: "#D8D2C4",
      },
      fontFamily: {
        // Transitional serif for editorial gravitas (§ type)
        display: ["var(--font-serif)", "Newsreader", "Georgia", "serif"],
        // Humanist sans, readable for older patients
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // calm, generous scale with real vertical rhythm
        xs: ["0.8125rem", { lineHeight: "1.6" }],
        sm: ["0.9375rem", { lineHeight: "1.65" }],
        base: ["1.0625rem", { lineHeight: "1.7" }],
        lg: ["1.1875rem", { lineHeight: "1.7" }],
        xl: ["1.375rem", { lineHeight: "1.5" }],
        "2xl": ["1.625rem", { lineHeight: "1.35", letterSpacing: "-0.005em" }],
        "3xl": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "4xl": ["2.5rem", { lineHeight: "1.12", letterSpacing: "-0.012em" }],
        "5xl": ["3.1rem", { lineHeight: "1.06", letterSpacing: "-0.018em" }],
        "6xl": ["3.85rem", { lineHeight: "1.02", letterSpacing: "-0.022em" }],
      },
      maxWidth: {
        content: "1120px",
        reading: "640px",
      },
      borderRadius: {
        DEFAULT: "10px",
        lg: "14px",
      },
    },
  },
  plugins: [],
};
export default config;
