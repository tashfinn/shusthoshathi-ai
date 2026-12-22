/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#004b87', // Brand medical deep blue
          900: '#0c4a6e',
          950: '#082f49',
        },
        cyanAccent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#008080', // Brand teal
          900: '#164e63',
        },
        navy: {
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      // Slightly larger type scale: the app uses text-xs for most body copy,
      // so lift the small sizes to stay readable on desktop and phone.
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.25rem' }],
        sm: ['0.9375rem', { lineHeight: '1.45rem' }],
        base: ['1.0625rem', { lineHeight: '1.65rem' }],
      },
      fontFamily: {
        sans: ['Inter', 'Hind Siliguri', 'system-ui', 'sans-serif'],
        bengali: ['Hind Siliguri', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(0, 75, 135, 0.05), 0 1px 2px -1px rgba(0, 75, 135, 0.05)',
        card: '0 4px 6px -1px rgba(0, 75, 135, 0.07), 0 2px 4px -2px rgba(0, 75, 135, 0.05)',
        elevated: '0 10px 15px -3px rgba(0, 75, 135, 0.1), 0 4px 6px -4px rgba(0, 75, 135, 0.05)',
      },
    },
  },
  plugins: [],
};

