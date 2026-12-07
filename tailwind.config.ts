import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./mdx-components.tsx",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#04080f",
          900: "#070d17",
          850: "#0a121f",
          800: "#0d1727",
          750: "#111d30",
          700: "#16243a",
        },
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        display: [
          "Space Grotesk Variable",
          "Space Grotesk",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono Variable",
          "JetBrains Mono",
          "ui-monospace",
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 50px -12px rgba(52, 211, 153, 0.35)",
        "glow-sm": "0 0 24px -8px rgba(52, 211, 153, 0.4)",
        panel: "0 24px 60px -30px rgba(0, 0, 0, 0.9)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scan: {
          "0%": { top: "0%", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.6" },
          "100%": { top: "100%", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
        caret: {
          "0%, 45%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "fade-up": "fade-up 0.65s cubic-bezier(0.21, 0.6, 0.35, 1) both",
        "fade-in": "fade-in 0.8s ease both",
        scan: "scan 7s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        caret: "caret 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
