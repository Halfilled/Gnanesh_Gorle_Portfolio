/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'burnt-orange': '#D5360C',
        'warm-ivory': '#E6D5BD',
        'soft-black': '#101010',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Space Grotesk', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'artistic': '0 20px 40px -15px rgba(16, 16, 16, 0.12)',
        'orange-depth': '0 12px 30px -6px rgba(213, 54, 12, 0.35)',
        'card-warm': '0 16px 36px -10px rgba(16, 16, 16, 0.12), 0 2px 6px -1px rgba(16, 16, 16, 0.08)',
      }
    },
  },
  plugins: [],
}
