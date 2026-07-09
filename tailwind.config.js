/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          red: '#B71C1C',
          'red-dark': '#7F0000',
          'red-light': '#E53935',
          gold: '#D4AF37',
          'gold-light': '#F0D060',
          'gold-dark': '#A08020',
          charcoal: '#1A1A1A',
          'charcoal-light': '#2D2D2D',
          cream: '#FAFAF8',
          'soft-white': '#F5F5F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 175, 55, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(212, 175, 55, 0)' },
        }
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #B71C1C 0%, #7F0000 100%)',
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #A08020 100%)',
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(183, 28, 28, 0.15)',
        'gold': '0 4px 30px rgba(212, 175, 55, 0.3)',
        'card': '0 20px 60px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 30px 80px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
