/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F6F4",
        surface: "#FFFFFF",
        "surface-2": "#EFEFEC",
        ink: "#111214",
        muted: "#5C6069",
        accent: "#1C3D5A",
        line: "#E2E3DF",
        "line-strong": "#C9CBC6",
        "portrait-bg": "#EAEAE6",
        "story-bg": "#EFEFEC",
      },
      fontFamily: {
        sans: ["Urbanist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
        display: ["Urbanist", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
        tight: "-0.015em",
      },
      lineHeight: {
        display: "1.02",
        heading: "1.08",
        body: "1.6",
      },
    },
  },
  plugins: [],
};
