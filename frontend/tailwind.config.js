const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'Inter', ...defaultTheme.fontFamily.sans]
      },
      colors: {
        brand: {
          light: '#f7f7c7',
          DEFAULT: '#ffd96f',
          soft: '#b89f6d',
          gold: '#FFD700'
        }
      },
      boxShadow: {
        soft: '0 20px 50px rgba(255, 229, 111, 0.87)'
      }
    }
  },
  plugins: []
};
