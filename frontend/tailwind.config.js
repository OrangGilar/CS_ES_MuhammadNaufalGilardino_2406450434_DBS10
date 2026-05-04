/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'midnight-ink':   '#303336',
        'charcoal-text':  '#44474b',
        'storm-gray':     '#55606e',
        'subtle-ash':     '#838b96',
        'silver-mist':    '#9299a4',
        'off-white':      '#f8faff',
        'cloud-gray':     '#f2f5f7',
        'frost-border':   '#dfe3e8',
        'ocean-blue':     '#2576eb',
        'sky-blue':       '#5c9cf5',
        'action-blue':    '#4f91fb',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      borderRadius: {
        'card': '18px',
        'input': '6px',
        'icon': '3px',
        'hero': '12.8px',
      },
      boxShadow: {
        'sm': 'rgba(0,0,0,0.1) 0px 2px 8px 0px, rgba(0,0,0,0.1) 0px 0px 2px 0px',
      },
      maxWidth: {
        'page': '900px',
      },
    },
  },
  plugins: [],
};
