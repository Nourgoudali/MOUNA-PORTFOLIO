/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102A43',
        logistics: '#1D4ED8',
        tealAccent: '#14B8A6',
        surface: '#F8FAFC',
        slateDark: '#1E293B',
        borderLight: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(16, 42, 67, 0.06), 0 1px 3px rgba(16, 42, 67, 0.04)',
        cardHover: '0 14px 32px -8px rgba(16, 42, 67, 0.12), 0 4px 10px -2px rgba(29, 78, 216, 0.06)',
      },
    },
  },
  plugins: [],
};
