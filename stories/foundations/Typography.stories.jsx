import React from 'react';

export default {
  title: 'Foundations/Typography',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'DL_ type system. Fourteen text styles from the type tokens. Two fonts only: Inter (sans) and Fira Code (mono). No italic. Sentence case. Letter spacing is an em value (Figma percent of font size). Hero fira is Fira Code 450, size type/hero-fira/size, line-height 105%, letter-spacing -2.5%. Hero bold is Inter 800, size type/hero-bold/size, line-height 110%.',
      },
    },
  },
};

const TypeRow = ({ token, specs, preview, className, style }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: '32px', padding: '20px 0', borderBottom: '0.5px solid #F0F0F0' }}>
    <div style={{ minWidth: '240px', flexShrink: 0 }}>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '12px', color: '#A63D1F' }}>{token}</div>
      <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '11px', color: '#999', marginTop: '2px' }}>{specs}</div>
    </div>
    <div data-type={token} className={className} style={style}>{preview}</div>
  </div>
);

const family = (name) => ({ fontFamily: `var(--type-${name}-font-family)` });

export const TypeScale = {
  render: () => (
    <div style={{ fontFamily: '"Inter", sans-serif', maxWidth: '1100px' }}>
      <h3 style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#111', marginBottom: '8px' }}>Type scale</h3>

      <TypeRow
        token="type/hero-fira"
        specs="Fira Code 450 · 32/48/64 · 105% · -0.025em"
        preview="Intro line"
        className="text-hero-fira"
        style={{ ...family('hero-fira'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/hero-bold"
        specs="Inter 800 · 40/56/80 · 110% · -0.03em"
        preview="Punchline."
        className="text-hero-bold"
        style={{ ...family('hero-bold'), color: 'var(--color-accent-default)' }}
      />
      <TypeRow
        token="type/hero-light"
        specs="Inter 400 · 72px · 80px · -0.02em"
        preview="I simplify complexity"
        className="text-hero-light"
        style={{ ...family('hero-light'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/h1"
        specs="Inter 700 · 48px · 56px · -0.01em"
        preview="Page title"
        className="text-h1"
        style={{ ...family('h1'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/h2"
        specs="Inter 600 · 32px · 40px · 0"
        preview="Section header"
        className="text-h2"
        style={{ ...family('h2'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/h3"
        specs="Inter 600 · 20px · 28px · 0"
        preview="Card title"
        className="text-h3"
        style={{ ...family('h3'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/h4"
        specs="Inter 600 · 24px · normal · 0"
        preview="Subsection"
        className="text-h4"
        style={{ ...family('h4'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/body-lg"
        specs="Inter 400 · 18px · 28px · 0"
        preview="Case study body text — used for longer content sections."
        className="text-body-lg"
        style={{ ...family('body-lg'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/body"
        specs="Inter 400 · 16px · 24px · 0"
        preview="Standard body text — used across all sections of the portfolio."
        className="text-body"
        style={{ ...family('body'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/label"
        specs="Fira Code 400 · 14px · 20px · 0"
        preview="[UX Strategy_] [AI Agent_]"
        className="text-label"
        style={{ ...family('label'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/section-label"
        specs="Fira Code 500 · 13px · 20px · 0.08em"
        preview="01 / Selected work"
        className="text-section-label"
        style={{ ...family('section-label'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/caption"
        specs="Inter 400 · 13px · 20px · 0"
        preview="Dates, secondary info"
        className="text-caption"
        style={{ ...family('caption'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/mark"
        specs="Fira Code 500 · 16px · 24px · 0"
        preview="DL_"
        className="text-mark"
        style={{ ...family('mark'), color: 'var(--color-text-primary)' }}
      />
      <TypeRow
        token="type/heading-fira"
        specs="Fira Code 400 · 48px · 115% · -0.01em"
        preview="Project title"
        className="text-heading-fira"
        style={{ ...family('heading-fira'), color: 'var(--color-text-heading-fira)' }}
      />
    </div>
  ),
};

function HeroPair() {
  return (
    <div data-hero-pair="" style={{ padding: 'var(--layout-margin)' }}>
      <p
        data-type="type/hero-fira"
        className="text-hero-fira"
        style={{ ...family('hero-fira'), color: 'var(--color-text-primary)' }}
      >
        Intro line
      </p>
      <p
        data-type="type/hero-bold"
        className="text-hero-bold"
        style={{ ...family('hero-bold'), color: 'var(--color-accent-default)' }}
      >
        Punchline.
      </p>
    </div>
  );
}

const heroPairDocs = {
  description: {
    story:
      'Home hero pair. Intro is type/hero-fira at 32/48/64. Punchline is type/hero-bold at 40/56/80. Sizes follow the dl375, dl768, and dl1280 viewports.',
  },
};

export const HeroPair375 = {
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'dl375' },
    docs: heroPairDocs,
  },
  render: () => <HeroPair />,
};

export const HeroPair768 = {
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'dl768' },
    docs: heroPairDocs,
  },
  render: () => <HeroPair />,
};

export const HeroPair1280 = {
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'dl1280' },
    docs: heroPairDocs,
  },
  render: () => <HeroPair />,
};
