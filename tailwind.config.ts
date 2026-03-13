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
        ink: "#0f0f0f",
        paper: "#faf8f4",
        cream: "#f2ede4",
        accent: "#c8602a",
        "accent-light": "#f5e9e1",
        gold: "#b8962e",
        muted: "#6b6560",
        border: "#ddd8cf",
        "tag-bg": "#e8f4f0",
        "tag-text": "#1a6b54",
        "code-bg": "#1e1c1a",
        "code-text": "#e8d5b0",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
