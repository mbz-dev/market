/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    "from-emerald-500/20",
    "border-emerald-400/30",
    "from-amber-500/20",
    "border-amber-400/30",
    "from-orange-500/20",
    "border-orange-400/30",
  ],
  plugins: [],
};
