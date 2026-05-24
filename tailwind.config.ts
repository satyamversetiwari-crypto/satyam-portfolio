import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Cormorant'", "Georgia", "serif"],
      },
      colors: {
        ivory: "#F7F4EF",
        "warm-white": "#FAFAF8",
        parchment: "#EDE8DF",
        charcoal: "#1C1C1A",
        "deep-brown": "#2A2520",
        muted: "#6B6560",
        "muted-light": "#9E9890",
        olive: "#6B6B4A",
        "olive-light": "#8A8A60",
        gold: "#B09A6B",
        "gold-light": "#C4AE82",
        border: "#DDD8CF",
        "border-dark": "#C5BFB5",
      },
      letterSpacing: {
        widest: "0.25em",
        wider: "0.15em",
        editorial: "0.08em",
      },
      lineHeight: {
        editorial: "1.2",
        reading: "1.75",
        loose: "2",
      },
      maxWidth: {
        editorial: "1320px",
        "prose-lg": "720px",
      },
    },
  },
  plugins: [],
};
export default config;
