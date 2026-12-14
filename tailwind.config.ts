import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cyfendry brand palette. Tonal steps only; see docs/brand/tokens.md for contrast pairs.
        carbon: { DEFAULT: "#101010", 900: "#0A0A0A", 800: "#161616", 700: "#1F1F1F", 600: "#2B2B2B" },
        chalk: { DEFAULT: "#F5F3EF", 200: "#EBE8E2", 300: "#DCD8D0" },
        // #008F83 is the signature. Use teal-700 for text and filled buttons on light grounds (AA);
        // teal-400 for text on carbon.
        teal: { DEFAULT: "#008F83", 800: "#005A53", 700: "#00736A", 600: "#008F83", 400: "#2FB3A6", 300: "#6CCBC0", 100: "#DDEFEC" },
        graphite: { DEFAULT: "#2E2E2E", 600: "#4D4D4D", 500: "#6B6B6B", 400: "#8F8F8F", 300: "#BDBDBD", 200: "#E3E1DC" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "80rem" },
      letterSpacing: { eyebrow: "0.16em" },
      // Motion tokens: short, decelerating transitions by default.
      transitionTimingFunction: { DEFAULT: "cubic-bezier(0.2, 0.7, 0.2, 1)", out: "cubic-bezier(0.2, 0.7, 0.2, 1)", "in-out": "cubic-bezier(0.65, 0, 0.35, 1)" },
      transitionDuration: { DEFAULT: "180ms", fast: "140ms", base: "180ms", slow: "240ms" },
      boxShadow: {
        // Layered elevation, used only where something floats above content.
        float: "0 0 0 1px rgba(16,16,16,0.06), 0 2px 4px -1px rgba(16,16,16,0.06), 0 16px 32px -12px rgba(16,16,16,0.22)",
        raise: "0 0 0 1px rgba(16,16,16,0.06), 0 1px 2px rgba(16,16,16,0.05), 0 8px 20px -12px rgba(16,16,16,0.18)",
      },
      keyframes: {
        enter: { from: { opacity: "0", transform: "translateY(-4px)" }, to: { opacity: "1", transform: "none" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        draw: { from: { strokeDashoffset: "24" }, to: { strokeDashoffset: "0" } },
        spin: { to: { transform: "rotate(360deg)" } },
        rise: { from: { opacity: "0", transform: "translateY(0.4em)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        enter: "enter 180ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-up": "fade-up 240ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
        draw: "draw 320ms 120ms cubic-bezier(0.65, 0, 0.35, 1) both",
        spin: "spin 700ms linear infinite",
        rise: "rise 900ms cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
