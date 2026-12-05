import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0A1633", 900: "#060E22", 800: "#0A1633", 700: "#13224A", 600: "#1E3160" },
        teal: { DEFAULT: "#007F79", 700: "#00655F", 600: "#007F79", 300: "#5CC3BC", 100: "#E3F2F1" },
        mist: "#F4F6F8",
        slate: { DEFAULT: "#334155", 600: "#475569", 500: "#64748B", 300: "#CBD5E1", 200: "#E2E8F0" },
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
        float: "0 0 0 1px rgba(10,22,51,0.06), 0 2px 4px -1px rgba(10,22,51,0.06), 0 16px 32px -12px rgba(10,22,51,0.22)",
        raise: "0 0 0 1px rgba(10,22,51,0.06), 0 1px 2px rgba(10,22,51,0.05), 0 8px 20px -12px rgba(10,22,51,0.18)",
      },
      keyframes: {
        enter: { from: { opacity: "0", transform: "translateY(-4px)" }, to: { opacity: "1", transform: "none" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        draw: { from: { strokeDashoffset: "24" }, to: { strokeDashoffset: "0" } },
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        enter: "enter 180ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-up": "fade-up 240ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
        draw: "draw 320ms 120ms cubic-bezier(0.65, 0, 0.35, 1) both",
        spin: "spin 700ms linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
