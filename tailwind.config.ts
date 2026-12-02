import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          primary: "#C2410C",
          hover: "#9A3412",
          accent: "#EA580C",
        },
        warm: {
          bg: "#F7F4EE",
          card: "#FDFBF7",
          raised: "#EFE9DF",
          ink: "#1F1B16",
          secondary: "#5E554A",
          muted: "#7B7266",
          "dark-deep": "#12110F",
          "dark-bg": "#161513",
          "dark-card": "#1C1A18",
          "dark-raised": "#262421",
          "dark-ink": "#EFE9DE",
          "dark-secondary": "#AAA398",
          "dark-muted": "#8A847A",
        },
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
