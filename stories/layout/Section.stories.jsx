import React from 'react';
import Section from '../../src/components/layout/Section';
import MetadataPanel from '../MetadataPanel';
import sectionMeta from '../../src/metadata/section.json';

function Columns({ count }) {
  return (
    <>
      <Section>
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="h-[var(--space-16)] border border-border" />
        ))}
      </Section>
      <Section>
        <div className="col-span-full h-[var(--space-16)] border border-border" />
      </Section>
      <Section>
        <div className="col-span-full h-[var(--space-16)] border border-border" />
      </Section>
    </>
  );
}

export default {
  title: 'Layout/Section',
  component: Section,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Layout wrapper for layout/margin, layout/columns, layout/gutter, layout/container-max, and layout/section-spacing. Token visualisation, not a page.',
      },
    },
  },
};

export const Mobile375 = {
  parameters: { viewport: { defaultViewport: 'dl375' } },
  render: () => <Columns count={4} />,
};

export const Tablet768 = {
  parameters: { viewport: { defaultViewport: 'dl768' } },
  render: () => <Columns count={8} />,
};

export const Desktop1280 = {
  parameters: { viewport: { defaultViewport: 'dl1280' } },
  render: () => <Columns count={12} />,
};

export const Guidelines = {
  render: () => <MetadataPanel meta={sectionMeta} />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Rendered directly from src/metadata/section.json — edit that file, not this story, to change these rules.',
      },
    },
  },
};
