module.exports = {
  content: ['./index.html', './js/**/*.js', '!./js/app.bundle.js', '!./js/data/**'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          bg: 'var(--color-primary-bg)',
          border: 'var(--color-primary-border)'
        },
        surface: {
          page: 'var(--color-page-bg)',
          card: 'var(--color-card-bg)',
          subtle: 'var(--color-subtle-bg)'
        },
        ink: {
          main: 'var(--color-text-main)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)'
        }
      },
      borderRadius: {
        tag: 'var(--radius-tag)',
        btn: 'var(--radius-btn)',
        card: 'var(--radius-card)',
        modal: 'var(--radius-modal)'
      }
    }
  },
  plugins: []
};
