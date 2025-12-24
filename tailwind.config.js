/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        christmas: {
          red: '#DC2626',
          green: '#16A34A',
          brown: '#92400E',
          cream: '#FFFFFF',
          gold: '#F59E0B',
          light: '#FEF3C7',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'handwriting': ['Dancing Script', 'cursive'],
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'bloom': 'bloom 0.8s ease-out forwards',
      },
      keyframes: {
        'pulse-glow': {
          '0%': { 
            boxShadow: '0 0 20px rgba(196, 30, 58, 0.5)',
            transform: 'scale(1)'
          },
          '100%': { 
            boxShadow: '0 0 30px rgba(196, 30, 58, 0.8)',
            transform: 'scale(1.02)'
          }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'bloom': {
          '0%': { 
            transform: 'scale(0) rotate(-180deg)',
            opacity: '0'
          },
          '100%': { 
            transform: 'scale(1) rotate(0deg)',
            opacity: '1'
          }
        }
      }
    },
  },
  plugins: [],
}