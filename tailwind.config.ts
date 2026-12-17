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
        background: "#0E1117",
        surface: {
          DEFAULT: "#171B24",
          light: "#202532",
          border: "#2A3141",
        },
        accent: {
          DEFAULT: "#FF7A3D",
          hover: "#f26b2d",
          light: "#ff9462",
          muted: "rgba(255, 122, 61, 0.12)",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
