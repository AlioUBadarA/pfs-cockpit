/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1b75bc',
          medium: '#62bb46',
          light: '#4a9bd6',
        },
        // Palette Partners In Food Solutions : deux couleurs calmes (bleu, blanc)
        // et une touche qui réveille (vert), à utiliser avec parcimonie.
        pfs: {
          blue: '#1b75bc',
          'blue-dark': '#0f4c81',
          'blue-ink': '#0b2a47',
          'blue-tint': '#eaf3fb',
          'blue-wash': '#f5f9fc',
          'blue-line': '#d9e6f1',
          green: '#62bb46',
          'green-dark': '#4f9d37',
          'green-tint': '#eef8ea',
        },
        danger: '#CC0000',
        warning: '#F9A825',
        // Système visuel "Cockpit Commercial" — palette du logo Partners In Food Solutions.
        cockpit: {
          bg: '#f5f9fc',
          sidebar: '#0b2a47',
          sidebarText: '#9db3c2',
          border: '#dde3e8',
          accent: '#1b75bc',
          accentLight: '#62bb46',
        },
      },
      fontFamily: {
        sans: ['Source Sans 3', 'system-ui', 'sans-serif'],
        display: ['Source Serif 4', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
