import React from 'react';

export default {
  title: 'Foundations/Colors',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'DL_ color system. Accent is terracotta #A63D1F. Default text is #302B2B. Figma also defines secondary, tertiary, disabled, and placeholder text, inverse and disabled backgrounds, and subtle feedback colors. Terracotta is punctuation — one per viewport, highest-signal element.',
      },
    },
  },
};

const Swatch = ({ name, variable, hex, description }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: '1px solid #F0F0F0' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: `var(${variable})`, border: '1px solid #E5E5E5', flexShrink: 0 }} />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '13px', color: '#111' }}>{name}</div>
      <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '11px', color: '#999' }}>{variable} · {hex}</div>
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

export const ColorSystem = {
  render: () => (
    <div style={{ fontFamily: '"Inter", sans-serif', maxWidth: '700px' }}>
      <Section title="Core">
        <Swatch name="primitive/black" variable="--color-text-primary" hex="#302B2B" description="All body and heading text — never muted" />
        <Swatch name="primitive/white" variable="--color-bg-default" hex="#FFFFFF" description="Page background" />
        <Swatch name="primitive/gray-100" variable="--color-surface-default" hex="#F5F5F5" description="Card and section backgrounds" />
        <Swatch name="primitive/border-default" variable="--color-border-default" hex="#E5E5E5" description="Dividers, card borders" />
      </Section>

      <Section title="Accent — Terracotta">
        <Swatch name="terracotta-60" variable="--color-accent-pressed" hex="#C4633D" description="Pressed — lighter rebound" />
        <Swatch name="terracotta-100" variable="--color-accent-default" hex="#A63D1F" description="Brand accent — one per viewport" />
        <Swatch name="terracotta-140" variable="--color-accent-hover" hex="#7A2D15" description="Hover — darker approach" />
      </Section>

      <Section title="Text">
        <Swatch name="color/text/secondary" variable="--color-text-secondary" hex="rgba(0,0,0,0.70)" description="Secondary text" />
        <Swatch name="color/text/tertiary" variable="--color-text-tertiary" hex="rgba(0,0,0,0.55)" description="Tertiary text" />
        <Swatch name="color/text/heading-fira" variable="--color-text-heading-fira" hex="#302B2B" description="Fira headings. Same primitive black as text primary" />
        <Swatch name="color/text/inverse" variable="--color-text-inverse" hex="#FFFFFF" description="Text on inverse backgrounds. Same primitive white" />
        <Swatch name="color/text/disabled" variable="--color-text-disabled" hex="rgba(0,0,0,0.35)" description="Disabled text" />
        <Swatch name="color/text/placeholder" variable="--color-text-placeholder" hex="rgba(0,0,0,0.35)" description="Placeholder text. Same alpha as disabled, separate token" />
      </Section>

      <Section title="Background">
        <Swatch name="color/bg/inverse" variable="--color-bg-inverse" hex="#302B2B" description="Inverse background. Same primitive black" />
        <Swatch name="color/bg/disabled" variable="--color-bg-disabled" hex="#F5F5F5" description="Disabled background. Same gray-100 as surface" />
      </Section>

      <Section title="Feedback">
        <Swatch name="green-100" variable="--color-feedback-success" hex="#2D6A4F" description="Confirmation, completion" />
        <Swatch name="yellow-100" variable="--color-feedback-warning" hex="#92711A" description="Caution states" />
        <Swatch name="red-100" variable="--color-feedback-error" hex="#8B1A1A" description="Error — distinct from terracotta" />
        <Swatch name="blue-100" variable="--color-feedback-info" hex="#2D4A7A" description="Informational" />
        <Swatch name="color/feedback/success-subtle" variable="--color-feedback-success-subtle" hex="#E5F5EB" description="Success subtle background" />
        <Swatch name="color/feedback/warning-subtle" variable="--color-feedback-warning-subtle" hex="#FAF2DE" description="Warning subtle background" />
        <Swatch name="color/feedback/error-subtle" variable="--color-feedback-error-subtle" hex="#FAE8E8" description="Error subtle background" />
        <Swatch name="color/feedback/info-subtle" variable="--color-feedback-info-subtle" hex="#E5EDFA" description="Info subtle background" />
        <Swatch name="color/feedback/warning-text" variable="--color-feedback-warning-text" hex="#73590D" description="Warning text" />
      </Section>
    </div>
  ),
};
