import type { Config } from "tailwindcss";

const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0e1115",
        panel: "#151a20",
        line: "rgba(114, 219, 243, 0.2)",
        paper: "#e7eef2",
        muted: "#c5d2d8",
        teal: {
          1: "#4790a1",
          2: "#52a9bb",
          3: "#60c2d9",
          4: "#6bd2ec",
          5: "#72dbf3",
        },
        leaf: "#3cb371",
        tomato: "#ff6347",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: [
          "Menlo",
          "ui-monospace",
          "SFMono-Regular",
          "Cascadia Mono",
          "Segoe UI Mono",
          "monospace",
        ],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
