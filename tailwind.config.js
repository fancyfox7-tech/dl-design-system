const typeUtilities = [
  'hero-fira',
  'hero-bold',
  'hero-light',
  'h1',
  'h2',
  'h3',
  'h4',
  'body-lg',
  'body',
  'label',
  'section-label',
  'caption',
  'mark',
  'heading-fira',
];

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx}',
    './stories/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      screens: {
        tablet: '768px',
        desktop: '1280px',
      },
      colors: {
        bg:      'var(--color-bg-default)',
        text:    'var(--color-text-primary)',
        accent:  'var(--color-accent-default)',
        'accent-hover':   'var(--color-accent-hover)',
        'accent-pressed': 'var(--color-accent-pressed)',
        surface: 'var(--color-surface-default)',
        border:  'var(--color-border-default)',
        'status-live': 'var(--color-status-live)',
        'status-live-core': 'var(--color-status-live-core)',
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        button: 'var(--radius-button-default)',
        card:   'var(--radius-card-default)',
        tag:    'var(--radius-tag-default)',
        input:  'var(--radius-input-default)',
        image: 'var(--radius-image)',
        portrait: 'var(--radius-portrait)',
      },
      fontSize: Object.fromEntries(
        typeUtilities.map((name) => [
          name,
          [
            `var(--type-${name}-font-size)`,
            {
              lineHeight: `var(--type-${name}-line-height)`,
              letterSpacing: `var(--type-${name}-letter-spacing)`,
              fontWeight: `var(--type-${name}-font-weight)`,
            },
          ],
        ]),
      ),
      spacing: {
        'inline-xs': 'var(--spacing-inline-xs)',
        'inline-sm': 'var(--spacing-inline-sm)',
        'inline-md': 'var(--spacing-inline-md)',
        'inline-lg': 'var(--spacing-inline-lg)',
        'stack-xs':  'var(--spacing-stack-xs)',
        'stack-sm':  'var(--spacing-stack-sm)',
        'stack-md':  'var(--spacing-stack-md)',
        'stack-lg':  'var(--spacing-stack-lg)',
        'stack-xl':  'var(--spacing-stack-xl)',
      },
      boxShadow: {
        'card-hover': 'var(--elevation-card-hover)',
        'focus':      'var(--elevation-focus)',
      },
      animation: {
        'status-pulse': 'dl-status-pulse var(--motion-duration-pulse) var(--motion-easing-pulse) infinite',
      },
    },
  },
  plugins: [],
};
