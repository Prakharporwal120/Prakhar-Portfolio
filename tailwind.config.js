/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        poster: ['"Bebas Neue"', '"Anton"', 'Impact', '"Arial Narrow"', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ivory: '#FAF9F6',
        lavender: '#EEEAFE',
        'pastel-blue': '#E9F2FF',
        'soft-grey': '#F3F4F6',
        'deep-navy': '#0B1020',
        charcoal: '#111318',
        'electric-violet': '#8B5CF6',
        'electric-blue': '#3B82F6',
        'cyan-accent': '#67E8F9',
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(11, 16, 32, 0.08)',
        'editorial-lg': '0 30px 70px -20px rgba(11, 16, 32, 0.14)',
        glow: '0 0 60px -12px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};
