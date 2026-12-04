import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        graphite: "#1A1A1A",
        ash: "#6E6E6E",
        hairline: "#E4E4E4",
        chalk: "#F4F4F4",
        paper: "#FFFFFF",
        marker: "#D9774E",
        beige: "#E8D9BE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Helvetica", "Arial", "sans-serif"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3rem, 9vw, 8rem)",
          { lineHeight: "0.95", letterSpacing: "-0.02em" },
        ],
        "display-l": [
          "clamp(2.5rem, 6vw, 5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.02em" },
        ],
        band: [
          "clamp(2rem, 4.8vw, 4rem)",
          { lineHeight: "0.95", letterSpacing: "-0.02em" },
        ],
        "display-s": [
          "clamp(1.75rem, 3.1vw, 2.875rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em" },
        ],
        "display-m": [
          "clamp(2rem, 4vw, 3.25rem)",
          { lineHeight: "1.05", letterSpacing: "-0.02em" },
        ],
        "body-l": ["1.125rem", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.65" }],
        caption: ["0.875rem", { lineHeight: "1.5" }],
        eyebrow: [
          "0.75rem",
          { lineHeight: "1.4", letterSpacing: "0.18em" },
        ],
      },
      maxWidth: {
        site: "1440px",
        measure: "68ch",
      },
      spacing: {
        gutter: "clamp(1.25rem, 5vw, 6rem)",
        "section-y": "clamp(6rem, 12vw, 12rem)",
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      opacity: {
        85: "0.85",
      },
      boxShadow: {
        glow: "0 0 28px 2px rgb(232 217 190 / 0.45)",
      },
      keyframes: {
        driftUp: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(-50%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "band-right": "marquee 45s linear infinite reverse",
        "slide-left": "marquee 60s linear infinite",
        "slide-right": "marquee 54s linear infinite reverse",
        "drift-up": "driftUp 28s linear infinite",
        "drift-up-slow": "driftUp 36s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
