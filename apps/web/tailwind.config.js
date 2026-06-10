/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eefff7',
          100: '#d7ffed',
          200: '#b2ffdb',
          300: '#76ffc0',
          400: '#33f49d',
          500: '#09d97a',
          600: '#01b461',
          700: '#058d4e',
          800: '#0a6f41',
          900: '#0a5b37',
          950: '#01331d',
        },
        algo: {
          DEFAULT: '#00d4aa',
          dark: '#00a884',
        },
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Cabinet Grotesk', 'Sora', 'sans-serif'],
      },
      backgroundImage: {
        'grid-dark': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 0h1v40H0zM40 0h1v40h-1zM0 0v1h40V0zM0 40v1h40v-1z' fill='%23ffffff08'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
