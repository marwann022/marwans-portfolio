/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#090a0d",
        surface: "#111318",
        "surface-2": "#171a22",
        ink: "#f5f5f7",
        muted: "#969ba8",
        accent: "#5b8def",
        live: "#34d399",
        lime: "#d9ff45",
        blue: "#5b8def",
        coral: "#ff8f7e",
        sand: "#e8bfa8",
        line: "rgba(255, 255, 255, 0.09)",
        "portrait-bg": "#14171f",
        "story-bg": "#111318",
        "dark-grid": "#0d0f14",
        "browser-dark": "#111318",
        "browser-small": "#1d2028",
        "gallery-bg": "#12141a",
        "skeleton-bg": "rgba(17, 19, 24, 0.92)",
        "detail-slot-bg": "#171a22",
      },
      fontFamily: {
        sans: ["Urbanist", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ["'Bodoni Moda'", "serif"],
        mono: ["Urbanist", "sans-serif"],
        display: ["Urbanist", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
        tight: "-0.015em",
      },
      lineHeight: {
        display: "1.04",
        heading: "1.08",
        body: "1.6",
      },
    },
  },
  plugins: [],
};
