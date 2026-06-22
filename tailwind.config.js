/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C17B68',
        secondary: '#8B6F5C',
        accent: '#D4A574',
        background: '#FAF7F2',
        surface: '#FFFFFF',
        text: '#2C2420',
        'text-muted': '#6B5D54',
        border: '#E8DFD6',
        success: '#7C9473',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
      },
    },
  },
  plugins: [],
}
