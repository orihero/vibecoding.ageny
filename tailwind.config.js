/** @type {import('tailwindcss').Config} */
import lineClamp from "@tailwindcss/line-clamp";

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "dm-sans": ["DM Sans", "Arial", "Helvetica", "sans-serif"],
        sans: ["DM Sans", "Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [lineClamp],
};
