/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        unesco: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0077D4', // Authentic UNESCO Blue
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',
        },
        teal: {
          300: '#48CAE4',
          400: '#00B4D8', // Lumina Cyan/Teal
          500: '#0096C7',
          600: '#0077B6',
        },
        cosmos: {
          950: '#070D18', // Cosmic Void
          900: '#0B132B', // Deepest Navy Slate
          850: '#0F1A36', // Elevated Card Fill
          800: '#1C2541', // Card Border / Header Slate
          700: '#3A506B', // Subtle Dividers
          400: '#94A3B8', // Muted Secondary
          100: '#F1F5F9', // Crisp Typography
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 119, 212, 0.15)',
        'glass-hover': '0 12px 40px 0 rgba(0, 180, 216, 0.25)',
        'glow-unesco': '0 0 25px rgba(0, 119, 212, 0.45)',
        'glow-teal': '0 0 25px rgba(0, 180, 216, 0.45)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '16px',
        'deep': '24px',
      }
    },
  },
  plugins: [],
}
