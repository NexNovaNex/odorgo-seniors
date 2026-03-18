/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#0F1A2E',
        clay: '#2E86AB',
        cream: '#F5F1EB',
        moss: '#142236',
        'clay-dark': '#1E6B8C',
        'clay-light': '#4DA8C9',
        warm: '#D4A574',
      },
      fontFamily: {
        heading: ['Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Georgia', 'serif'],
      },
      fontSize: {
        'sm': ['1rem', { lineHeight: '1.7' }],
        'base': ['1.25rem', { lineHeight: '1.85' }],
        'lg': ['1.375rem', { lineHeight: '1.85' }],
        'xl': ['1.5rem', { lineHeight: '1.75' }],
        '2xl': ['1.75rem', { lineHeight: '1.6' }],
      },
    },
  },
  plugins: [],
}
