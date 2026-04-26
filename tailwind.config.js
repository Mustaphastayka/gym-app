/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f8f0e4',
        ink: '#162016',
        muted: '#7a7469',
        leaf: '#2f8f5b',
        orange: '#f47b35',
        protein: '#3f80d6',
        carb: '#35a96a',
        gold: '#d8a72d',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(68, 48, 23, 0.08)',
        nav: '0 12px 32px rgba(30, 37, 29, 0.14)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
