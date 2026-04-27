import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE6",
        warmwhite: "#FDFAF6",
        gold: "#C9A84C",
        "gold-light": "#E8D5A3",
        charcoal: "#1A1A18",
        dark: "#111110",
        "text-body": "#4A4540",
        "text-muted": "#8C8279",
      },
    },
  },
  plugins: [],
};

export default config;
