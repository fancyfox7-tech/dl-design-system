import React from 'react';
import CaseStudyCard from '../../src/components/cards/CaseStudyCard';
import MetadataPanel from '../MetadataPanel';
import caseStudyCardMeta from '../../src/metadata/case-study-card.json';

const demoImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="260"><rect width="480" height="260" fill="%23302B2B"/><circle cx="360" cy="80" r="140" fill="%23A63D1F"/></svg>'
  );

export default {
  title: 'Cards/CaseStudyCard',
  component: CaseStudyCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'DL_ CaseStudyCard — image grayscale by default, full color + shadow + terracotta border on hover. See the Guidelines story for full rules.',
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    summary: { control: 'text' },
    index: { control: 'text' },
  },
};

export const Default = {
  args: {
    index: '01',
    title: 'Project title · Context',
    summary: 'One-line project summary describing the core problem and approach.',
    tags: ['Product', 'Strategy'],
  },
  render: (args) => (
    <div style={{ maxWidth: '480px' }}>
      <CaseStudyCard {...args} />
    </div>
  ),
};

export const WithImage = {
  args: {
    ...Default.args,
    image: demoImage,
  },
  render: Default.render,
};

export const NoTags = {
  args: {
    index: '02',
    title: 'Second project · Context',
    summary: 'One-line project summary describing the core problem and approach.',
  },
  render: Default.render,
};

export const Grid = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px', maxWidth: '1000px' }}>
      <CaseStudyCard
        index="01"
        title="Project title · Context"
        summary="One-line project summary describing the core problem and approach."
        tags={['Product', 'Strategy']}
        image={demoImage}
      />
      <CaseStudyCard
        index="02"
        title="Second project · Context"
        summary="Another one-line summary describing scope and outcome."
        tags={['Design system']}
      />
    </div>
  ),
};

const placeholder = {
  index: '01',
  title: 'Project title · Context',
  summary: 'One-line project summary.',
  tags: ['Tag_'],
};

function atWidth(width) {
  return function Render(args) {
    return (
      <div style={{ width }}>
        <CaseStudyCard {...args} />
      </div>
    );
  };
}

export const Vertical375 = {
  args: { ...placeholder },
  parameters: { viewport: { defaultViewport: 'dl375' }, layout: 'fullscreen' },
  render: atWidth(327),
};

export const Vertical768 = {
  args: { ...placeholder },
  parameters: { viewport: { defaultViewport: 'dl768' }, layout: 'fullscreen' },
  render: atWidth(688),
};

export const Vertical1280 = {
  args: { ...placeholder },
  parameters: { viewport: { defaultViewport: 'dl1280' }, layout: 'fullscreen' },
  render: atWidth(480),
};

export const Horizontal768 = {
  args: { ...placeholder, layout: 'horizontal' },
  parameters: {
    viewport: { defaultViewport: 'dl768' },
    layout: 'fullscreen',
    docs: { description: { story: 'Figma Horizontal is drawn at 440. No 375 variant.' } },
  },
  render: atWidth(440),
};

export const Horizontal1280 = {
  args: { ...placeholder, layout: 'horizontal' },
  parameters: {
    viewport: { defaultViewport: 'dl1280' },
    layout: 'fullscreen',
    docs: { description: { story: 'Figma Horizontal is drawn at 440. No 375 variant.' } },
  },
  render: atWidth(440),
};

export const Guidelines = {
  render: () => <MetadataPanel meta={caseStudyCardMeta} />,
  parameters: {
    docs: {
      description: {
        story: 'Rendered directly from src/metadata/case-study-card.json — edit that file, not this story, to change these rules.',
      },
    },
  },
};
