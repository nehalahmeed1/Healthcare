export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hospital: {
          bg: '#F5F7FA',
          teal: '#0F766E',
          tealDark: '#0B5D56',
          text: '#17313B',
          muted: '#6B7A86',
          line: '#D9E3EA',
        },
      },
      boxShadow: {
        card: '0 14px 40px rgba(15, 118, 110, 0.08)',
      },
      borderRadius: {
        xl2: '1.5rem',
      },
    },
  },
  plugins: [],
};
