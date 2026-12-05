import React from 'react';

export default {
  title: 'Foundations/Radius',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'DL_ radius tokens. Button, card, tag, and input end in /default. Image is 8px (--radius-image, same primitive as input). Portrait is 999px (--radius-portrait, same primitive as button and tag). CSS variables --radius-button, --radius-card, --radius-tag, and --radius-input alias the /default tokens.',
      },
    },
  },
};

const Row = ({ token, variable, value, description }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: '1px solid #F0F0F0' }}>
    <div
      style={{
        width: '72px',
        height: '48px',
        borderRadius: `var(${variable})`,
        background: '#F5F5F5',
        border: '1px solid #E5E5E5',
        flexShrink: 0,
      }}
    />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '13px', color: '#111' }}>{token}</div>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '11px', color: '#999' }}>{variable} · {value}</div>
    </div>
    <div style={{ fontSize: '12px', color: '#666', maxWidth: '240px' }}>{description}</div>
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '40px' }}>
    <h3 style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#111', marginBottom: '16px' }}>{title}</h3>
    {children}
  </div>
);

export const RadiusScale = {
  render: () => (
    <div style={{ fontFamily: '"Inter", sans-serif', maxWidth: '760px' }}>
      <Section title="Semantic">
        <Row token="radius/button/default" variable="--radius-button-default" value="999px" description="Pill buttons — locked" />
        <Row token="radius/card/default" variable="--radius-card-default" value="16px" description="Card corners" />
        <Row token="radius/tag/default" variable="--radius-tag-default" value="999px" description="Tag pills" />
        <Row token="radius/input/default" variable="--radius-input-default" value="8px" description="Input fields" />
        <Row token="radius/image" variable="--radius-image" value="8px" description="Images. Aliases radius/md, same 8px as input" />
        <Row token="radius/portrait" variable="--radius-portrait" value="999px" description="Portraits. Aliases radius/full, same 999px as button and tag" />
      </Section>

      <Section title="Primitive">
        <Row token="radius/none" variable="--radius-none" value="0px" description="No radius" />
        <Row token="radius/sm" variable="--radius-sm" value="4px" description="Tags, chips" />
        <Row token="radius/md" variable="--radius-md" value="8px" description="Cards, modals" />
        <Row token="radius/lg" variable="--radius-lg" value="16px" description="Large surfaces" />
        <Row token="radius/full" variable="--radius-full" value="999px" description="Pills — all buttons" />
      </Section>
    </div>
  ),
};
