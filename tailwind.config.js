/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'oklch(0.9789 0.0029 291.9412)',
        foreground: 'oklch(0.1448 0 0)',
      },
    },
  },
  plugins: [],
}
