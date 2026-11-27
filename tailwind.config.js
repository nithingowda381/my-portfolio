/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neoCanvas: '#F4F4F0',
        neoCard: '#FFFFFF',
        neoDark: '#121212',
        neoBorder: '#121212',
        neoYellow: '#FFE500',
        neoCyan: '#00F0FF',
        neoPink: '#FF5480',
        neoPurple: '#7B61FF',
      },
      fontFamily: {
        heading: ['"Dela Gothic One"', 'cursive', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'neo': '4px 4px 0px #121212',
        'neo-sm': '2px 2px 0px #121212',
        'neo-lg': '6px 6px 0px #121212',
        'neo-xl': '8px 8px 0px #121212',
      }
    },
  },
  plugins: [],
}
