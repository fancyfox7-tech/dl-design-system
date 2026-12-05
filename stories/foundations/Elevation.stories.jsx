import React from 'react';

export default {
  title: 'Foundations/Elevation',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'DL_ elevation tokens. Flat is the default. Shadows cover dropdowns, modals, card hover, and the focus ring.',
      },
    },
  },
};

const Row = ({ token, variable, value, description }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: '1px solid #F0F0F0' }}>
    <div
      style={{
        width: '120px',
        height: '48px',
        borderRadius: 'var(--radius-card-default)',
        background: '#FFFFFF',
        border: '1px solid #E5E5E5',
        boxShadow: `var(${variable})`,
        flexShrink: 0,
      }}
    />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '13px', color: '#111' }}>{token}</div>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '11px', color: '#999' }}>{variable}</div>
    </div>
    <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '11px', color: '#666', maxWidth: '280px' }}>{value}</div>
    <div style={{ fontSize: '12px', color: '#666', maxWidth: '160px' }}>{description}</div>
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '40px' }}>
    <h3 style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#111', marginBottom: '16px' }}>{title}</h3>
    {children}
  </div>
);

export const ElevationScale = {
  render: () => (
    <div style={{ fontFamily: '"Inter", sans-serif', maxWidth: '900px' }}>
      <Section title="Semantic">
        <Row token="elevation/flat" variable="--elevation-flat" value="none" description="DL_ default" />
        <Row token="elevation/dropdown" variable="--elevation-dropdown" value="0 4px 6px rgba(0,0,0,0.10)" description="Dropdowns" />
        <Row token="elevation/modal" variable="--elevation-modal" value="0 10px 15px rgba(0,0,0,0.10)" description="Modals" />
        <Row token="elevation/card-hover" variable="--elevation-card-hover" value="0 8px 30px rgba(0,0,0,0.12)" description="Card hover" />
        <Row token="elevation/focus" variable="--elevation-focus" value="0 0 0 2px #302B2B" description="Focus ring" />
      </Section>

      <Section title="Primitive">
        <Row token="shadow/sm" variable="--shadow-sm" value="0 1px 3px rgba(0,0,0,0.10)" description="Subtle containment" />
        <Row token="shadow/md" variable="--shadow-md" value="0 4px 6px rgba(0,0,0,0.10)" description="Dropdowns" />
        <Row token="shadow/lg" variable="--shadow-lg" value="0 10px 15px rgba(0,0,0,0.10)" description="Modals" />
        <Row token="shadow/card-hover" variable="--shadow-card-hover" value="0 8px 30px rgba(0,0,0,0.12)" description="Card hover" />
        <Row token="shadow/focus" variable="--shadow-focus" value="0 0 0 2px #302B2B" description="Focus ring" />
      </Section>
    </div>
  ),
};
