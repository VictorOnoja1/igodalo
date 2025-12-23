/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brighter Primary Purple Palette
        'forex-gold': '#B94CF7',      // Brighter vibrant purple (main)
        'forex-navy': '#0D0618',      // Deeper purple-black background
        'forex-teal': '#D946EF',      // Bright magenta/fuchsia accent
        
        // Extended Brighter Purple Shades
        'doxa-purple': '#A21CAF',     // Rich bright purple
        'doxa-pink': '#F0ABFC',       // Bright pink
        'doxa-violet': '#8B5CF6',     // Bright violet
        'doxa-lavender': '#E9D5FF',   // Light lavender
        'doxa-fuchsia': '#E879F9',    // Fuchsia
        'doxa-magenta': '#D946EF',    // Magenta
      },
      fontFamily: {
        'display': ['Clash Display', 'sans-serif'],
        'body': ['Satoshi', 'sans-serif'],
      },
      backgroundImage: {
        'purple-gradient': 'linear-gradient(135deg, #A21CAF 0%, #B94CF7 50%, #D946EF 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0D0618 0%, #1A0B2E 100%)',
      },
    },
  },
  plugins: [],
}
