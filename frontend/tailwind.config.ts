import type { Config } from "tailwindcss";
const defaultTheme = require('tailwindcss/defaultTheme');

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Keeps Poppins for sans, but adds serif support for that classy look
        sans: ['var(--font-poppins)', 'Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        brand: {
          light: '#f7f7c7',
          DEFAULT: '#ffd96f',
          soft: '#b89f6d',
          gold: '#FFD700',
          navy: '#16253e',   // The Royal Blue from your sidebar
          brown: '#4A3728',  // The deep brown from your text
          beige: '#FAF9F6',  // The premium background color
        }
      },
      boxShadow: {
        soft: '0 20px 50px rgba(255, 229, 111, 0.87)',
        premium: '0 10px 30px rgba(0, 0, 0, 0.05)', // Cleaner shadow for cards
      }
    }
  },
  plugins: [],
};

export default config;