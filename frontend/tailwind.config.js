/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#07101C',
          800: '#0B192C',
          700: '#132A46',
          600: '#1E3E62',
          500: '#2A5584',
          100: '#E6EDF5',
          50: '#F0F5FA',
        },
        gold: {
          600: '#B87814',
          500: '#D48C1C',
          400: '#F1B24A',
          300: '#FCD385',
          100: '#FEF3DB',
          50: '#FFF9ED',
        },
        saffron: {
          600: '#C25E00',
          500: '#E66F00',
          400: '#FF881A',
        },
        legal: {
          crimson: '#BE123C',
          emerald: '#059669',
          amber: '#D97706',
          slate: '#334155'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(11, 25, 44, 0.08), 0 2px 6px -1px rgba(11, 25, 44, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(11, 25, 44, 0.12), 0 4px 10px -2px rgba(11, 25, 44, 0.06)',
        'gold': '0 4px 14px 0 rgba(212, 140, 28, 0.25)',
      }
    },
  },
  plugins: [],
}
