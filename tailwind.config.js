/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        // Fresh, food-rescue green — signals freshness, growth, sustainability
        brand: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        // Deep evergreen for dark sections
        ink: {
          DEFAULT: '#0b1a13',
          800: '#10241a',
          900: '#0b1a13',
          950: '#06120c',
        },
      },
      keyframes: {
        'slide-up': {
          from: { transform: 'translateY(12px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        'pulse-urgent': {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.5' },
        },
      },
      animation: {
        'slide-up':     'slide-up 0.25s ease-out',
        'pulse-urgent': 'pulse-urgent 1.4s ease-in-out infinite',
      },
      boxShadow: {
        card: '0 1px 4px rgba(6,78,59,0.06), 0 4px 16px rgba(6,78,59,0.06)',
        'card-hover': '0 2px 8px rgba(6,78,59,0.10), 0 8px 24px rgba(6,78,59,0.10)',
      },
    },
  },
  plugins: [],
};
