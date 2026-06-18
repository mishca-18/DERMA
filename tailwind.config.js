/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7f9',
          100: '#dbeff2',
          200: '#bbe0e7',
          300: '#8ecad6',
          400: '#5baec0',
          500: '#3e92a6',
          600: '#34778b',
          700: '#2e6273',
          800: '#2a5160',
          900: '#0F4C5C', // Primary Teal
          950: '#163542',
        },
        navy: {
          900: '#0B2545', // Secondary Navy
        },
        accent: {
          500: '#E36414', // Accent for charts
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
}