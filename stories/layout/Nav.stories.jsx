import React from 'react';
import Nav from '../../src/components/layout/Nav';
import MetadataPanel from '../MetadataPanel';
import navMeta from '../../src/metadata/nav.json';

export default {
  title: 'Layout/Nav',
  component: Nav,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'DL_ Nav — 68px tall. DL_ mark, centered links, Download CV button. Scrolls with the page. Active link in terracotta-100, hover in terracotta-140. See the Guidelines story for full rules.',
      },
    },
  },
  argTypes: {
    activeLink: {
      control: 'select',
      options: ['Work', 'Process', 'About', 'Articles', 'Contact'],
      description: 'Current-page link, shown in terracotta',
    },
  },
};

export const Default = {
  args: { activeLink: 'Work' },
};

export const ActiveOnProcess = {
  args: { activeLink: 'Process' },
};

export const Guidelines = {
  render: () => <MetadataPanel meta={navMeta} />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Rendered directly from src/metadata/nav.json — edit that file, not this story, to change these rules.',
      },
    },
  },
};
