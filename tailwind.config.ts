import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./app.vue",
    "./*.{vue,js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F34436",
        accent: "#F34436",
        primaryGray: {
          100: "#ADADAD",
          200: "#1E1E1E",
          300: "#101010",
        },
      },
      fontSize: {
        "page-h-size": ["2rem", { lineHeight: "2.5rem" }],
        "section-h-size": ["1.375rem", { lineHeight: "1.75rem" }],
        "p-h-size": ["1rem", { lineHeight: "1.25rem" }],
        "p-size": ["0.875rem", { lineHeight: "1.3125rem" }],
      },
    },
  },
  plugins: [],
};

export default config;
