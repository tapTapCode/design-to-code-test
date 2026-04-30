/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#191c27",
        "dark-nav": "#1b1f2e",
        cream: "#faf4ec",
        "cream-dark": "#f2e8d8",
        gold: "#c9a07a",
        "gold-light": "#d4b48e",
        "gold-dark": "#a07848",
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
        jost: ["Jost", "sans-serif"],
      },
    },
  },
  plugins: [],
};
