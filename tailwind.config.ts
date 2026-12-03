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
    },
  },
  plugins: [],
};

export default config;
