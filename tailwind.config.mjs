/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fdf8f3',
          100: '#faeee1',
          200: '#f4dac1',
          300: '#ecbf97',
          400: '#e29963',
          500: '#d97a3d',
          600: '#c7612d',
          700: '#a64b25',
          800: '#863d24',
          900: '#6d3420',
        },
        ink: {
          900: '#141311',
          800: '#1e1c19',
          700: '#2d2a25',
        },
      },
    },
  },
  plugins: [],
};

export default config;
