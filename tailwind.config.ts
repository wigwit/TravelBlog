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
        paper: {
          DEFAULT: "#fffbeb",
          warm: "#fef3c7",
          shadow: "#fde68a",
        },
        ink: {
          DEFAULT: "#1e3a5f",
          muted: "#3b5f82",
          faint: "#6b8aab",
        },
        margin: {
          line: "#f59e0b",
        },
        ruled: {
          line: "#93c5fd",
        },
        tab: {
          active: "#fef08a",
          idle: "#dbeafe",
        },
        accent: {
          yellow: "#facc15",
          blue: "#2563eb",
          "blue-deep": "#1e40af",
        },
      },
      fontFamily: {
        hand: ["var(--font-hand)", "cursive"],
        diary: ["var(--font-diary)", "Georgia", "serif"],
      },
      boxShadow: {
        page: "2px 3px 12px rgba(30, 58, 95, 0.12), 0 0 0 1px rgba(37, 99, 235, 0.08)",
        panel:
          "0 8px 40px rgba(30, 58, 95, 0.18), 0 0 0 1px rgba(37, 99, 235, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
