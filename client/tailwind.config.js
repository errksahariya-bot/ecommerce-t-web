/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0F0F12',
        'neon-blue': '#00E5FF',
        'hot-magenta': '#FF2E88',
      },
      backgroundColor: {
        'dark-primary': '#0F0F12',
      },
    },
  },
  plugins: [],
}
