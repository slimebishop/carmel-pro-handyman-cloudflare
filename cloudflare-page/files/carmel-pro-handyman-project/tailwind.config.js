/** Build-time Tailwind config. Colors come from the CSS variables in src/input.css.
 *  `theme.colors` is replaced (not extended) so only these tokens exist:
 *  Tailwind's default palette (slate, amber, red, white...) is intentionally gone. */
module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',

      /* surfaces -> bg-page, bg-surface, bg-dark, bg-darker, bg-dark-hover */
      page: 'var(--color-bg-page)',
      surface: 'var(--color-surface)',
      dark: 'var(--color-bg-dark)',
      darker: 'var(--color-bg-darker)',
      'dark-hover': 'var(--color-bg-dark-hover)',

      /* text -> text-main, text-heading, text-muted, text-on-dark, text-on-dark-muted, text-on-accent */
      main: 'var(--color-text-main)',
      heading: 'var(--color-text-heading)',
      muted: 'var(--color-text-muted)',
      'on-dark': 'var(--color-text-on-dark)',
      'on-dark-muted': 'var(--color-text-on-dark-muted)',
      'on-accent': 'var(--color-text-on-accent)',

      /* accent -> bg-accent, text-accent, hover:bg-accent-hover ... */
      accent: { DEFAULT: 'var(--color-accent)', hover: 'var(--color-accent-hover)' },

      /* borders -> border-line, border-line-strong, border-line-dark */
      line: 'var(--color-border)',
      'line-strong': 'var(--color-border-strong)',
      'line-dark': 'var(--color-border-dark)',

      /* form errors -> border-error, text-error, bg-error-bg */
      error: 'var(--color-error)',
      'error-bg': 'var(--color-error-bg)'
    },
    extend: {
      borderColor: { DEFAULT: 'var(--color-border)' },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  }
};
