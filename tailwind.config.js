/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          obsidian: '#0D1F1A',
          deep: '#112822',
          surface: '#153029',
          border: '#26493F',
        },
        gold: {
          champagne: '#D4AF37',
          light: '#E6C775',
          brushed: '#C5A059',
        },
        ivory: {
          primary: '#F7F3EB',
          muted: '#9EB3AC',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'atelier': '0 24px 60px -15px rgba(0, 0, 0, 0.65)',
        'gold-glow': '0 0 32px -6px rgba(212, 175, 55, 0.35)',
      },
    },
  },
  plugins: [],
};
