// apps/landing-page-A/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "../../packages/ui/src/**/*.{vue,js,ts,jsx,tsx}", // Thêm dòng này
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
