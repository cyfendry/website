import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Territory 3 palette ("Intelligence with initiative"). See docs/brand/tokens.md for contrast pairs.
        carbon: { DEFAULT: "#111313", 900: "#0B0D0D", 800: "#161A1A", 700: "#1E2323", 600: "#2A3030" },
        chalk: { DEFAULT: "#F4F2ED", 200: "#EAE7E0", 300: "#DBD7CE" },
        paper: "#FBFAF7",
        // Signature teal #008D83 for fills and large type only. teal-700 for text on light grounds (AA);
        // teal-400 is luminous teal, for emphasis and links on carbon (AAA).
        /** Logo navy. Used sparingly as a highlight, never as a main ground. */
        navy: { DEFAULT: "#021A62", 700: "#0A2A8A" },
        green: "#008E73",
        mint: "#DCF0EA",
        teal: { DEFAULT: "#008D83", 900: "#0C2D2A", 850: "#0A4741", 800: "#005E57", 700: "#00756C", 600: "#008D83", 400: "#53D5C3", 300: "#8BE3D6", 100: "#DDF1EE" },
        graphite: { DEFAULT: "#2A2F2F", 600: "#5C6261", 500: "#5F6564", 400: "#8F9493", 300: "#A9AEAD", 200: "#E3E1DC" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-body)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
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
