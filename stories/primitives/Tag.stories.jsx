import React from 'react';
import Tag from '../../src/components/primitives/Tag';
import MetadataPanel from '../MetadataPanel';
import tagMeta from '../../src/metadata/tag.json';

export default {
  title: 'Primitives/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'DL_ Tag — outline pill, always [Label_] in Fira Code. Static by default; pass href to make it a real clickable filter with hover/focus states. See the Guidelines story for full rules.',
      },
    },
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Label text (brackets added automatically)',
    },
    href: {
      control: 'text',
      description: 'If set, renders as a clickable, hoverable anchor',
    },
  },
};

export const Static = {
  args: { children: 'Product' },
};

export const Interactive = {
  args: { children: 'Product', href: '#' },
};

export const Group = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Tag>Product</Tag>
      <Tag>Strategy</Tag>
      <Tag>Design system</Tag>
    </div>
  ),
};

export const Guidelines = {
  render: () => <MetadataPanel meta={tagMeta} />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Rendered directly from src/metadata/tag.json — edit that file, not this story, to change these rules.',
      },
    },
  },
};
