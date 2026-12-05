import React from 'react';
import Footer from '../../src/components/layout/Footer';
import MetadataPanel from '../MetadataPanel';
import footerMeta from '../../src/metadata/footer.json';

export default {
  title: 'Layout/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'DL_ Footer — mark + year on the left, tagline on the right with "for people." in terracotta. See the Guidelines story for full rules.',
      },
    },
  },
  argTypes: {
    year: {
      control: 'number',
      description: 'Copyright year',
    },
  },
};

export const Default = {
  args: {},
};

export const FixedYear = {
  args: { year: 2026 },
};

export const Desktop1280 = {
  args: { year: 2026 },
  parameters: { viewport: { defaultViewport: 'dl1280' } },
};

export const Tablet768 = {
  args: { year: 2026 },
  parameters: { viewport: { defaultViewport: 'dl768' } },
};

export const Mobile375 = {
  args: { year: 2026 },
  parameters: { viewport: { defaultViewport: 'dl375' } },
};

export const Guidelines = {
  render: () => <MetadataPanel meta={footerMeta} />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Rendered directly from src/metadata/footer.json — edit that file, not this story, to change these rules.',
      },
    },
  },
};
