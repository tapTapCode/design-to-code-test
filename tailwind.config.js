/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        "section-x": "clamp(16px, 6.94vw, 100px)",
      },
      colors: {
        dark: "#16191F",
        topbar: "#0D1017",
        cream: "#FFF7F0",
        ivory: "#FFFEFC",
        gold: "#C49E78",
        "gold-muted": "#A88665",
        "gold-line": "rgba(196, 158, 120, 0.2)",
        cocoa: "#523F3F",
        "cream-ink": "rgba(255, 247, 240, 0.8)",
        "cream-muted": "rgba(255, 247, 240, 0.7)",
        "cream-faint": "rgba(255, 247, 240, 0.05)",
        "gold-soft": "rgba(196, 158, 120, 0.1)",
        "border-soft": "rgba(43, 43, 43, 0.2)",
      },
      fontFamily: {
        aboreto: ["Aboreto", "system-ui", "sans-serif"],
        cormorant: ["Cormorant Garamond", "Georgia", "serif"],
      },
      boxShadow: {
        hero: "0px 25px 50px -12px rgba(0, 0, 0, 0.25)",
        card: "0px 6.11px 7.64px -4.59px rgba(0, 0, 0, 0.1), 0px 15.29px 19.11px -3.82px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};
