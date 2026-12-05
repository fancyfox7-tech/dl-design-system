import React from 'react';

const label = {
  fontFamily: '"Fira Code", monospace',
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'var(--color-text-primary)',
};

const heading = {
  ...label,
  fontSize: '12px',
  marginBottom: '12px',
};

const body = {
  fontFamily: '"Inter", sans-serif',
  fontSize: '13px',
  lineHeight: 1.5,
  color: 'var(--color-text-primary)',
};

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '32px' }}>
    <p style={heading}>{title}</p>
    {children}
  </div>
);

const Tag = ({ children }) => (
  <span
    style={{
      fontFamily: '"Fira Code", monospace',
      fontSize: '11px',
      color: 'var(--color-text-primary)',
      background: 'var(--color-surface-default)',
      border: '1px solid var(--color-border-default)',
      borderRadius: 'var(--radius-tag-default)',
      padding: '3px 10px',
      display: 'inline-block',
      marginRight: '8px',
      marginBottom: '8px',
    }}
  >
    [{children}_]
  </span>
);

/**
 * Renders a component's src/metadata/*.json schema directly in Storybook,
 * so the same rules AI agents read (usage_guidelines, anti_patterns, etc.)
 * are visible to humans without duplicating them in story text.
 */
const MetadataPanel = ({ meta }) => (
  <div style={{ fontFamily: '"Inter", sans-serif', maxWidth: '720px' }}>
    <p style={{ ...body, marginBottom: '32px', color: 'rgba(0,0,0,0.6)' }}>{meta.description}</p>

    <Section title="Usage guidelines">
      {Object.entries(meta.usage_guidelines).map(([variant, text]) => (
        <div key={variant} style={{ display: 'flex', gap: '16px', padding: '10px 0', borderBottom: '1px solid var(--color-border-default)' }}>
          <span style={{ ...label, flex: '0 0 100px' }}>{variant}</span>
          <span style={body}>{text}</span>
        </div>
      ))}
    </Section>

    <Section title="Anti-patterns — never do this">
      <ul style={{ listStyle: 'none' }}>
        {meta.anti_patterns.map((rule) => (
          <li
            key={rule}
            style={{
              ...body,
              color: 'var(--color-feedback-error)',
              padding: '8px 0 8px 20px',
              position: 'relative',
              borderBottom: '1px solid var(--color-border-default)',
            }}
          >
            <span style={{ position: 'absolute', left: 0 }}>✕</span>
            {rule}
          </li>
        ))}
      </ul>
    </Section>

    <Section title="States">
      {Object.entries(meta.states).map(([state, text]) => (
        <div key={state} style={{ display: 'flex', gap: '16px', padding: '10px 0', borderBottom: '1px solid var(--color-border-default)' }}>
          <span style={{ ...label, flex: '0 0 100px' }}>{state}</span>
          <span style={body}>{text}</span>
        </div>
      ))}
    </Section>

    <Section title="Tokens used">
      {meta.tokens_used.map((token) => (
        <Tag key={token}>{token}</Tag>
      ))}
    </Section>

    <Section title="Accessibility">
      {Object.entries(meta.accessibility).map(([key, text]) => (
        <div key={key} style={{ display: 'flex', gap: '16px', padding: '10px 0', borderBottom: '1px solid var(--color-border-default)' }}>
          <span style={{ ...label, flex: '0 0 100px' }}>{key.replace(/_/g, ' ')}</span>
          <span style={body}>{text}</span>
        </div>
      ))}
    </Section>
  </div>
);

export default MetadataPanel;
