import React from 'react';
import Nav from '../../src/components/layout/Nav';
import MetadataPanel from '../MetadataPanel';
import navMeta from '../../src/metadata/nav.json';

function Shell(Story) {
  return (
    <div style={{ minHeight: 600 }}>
      <Story />
      <div
        data-nav-sentinel=""
        style={{ height: 800, border: '1px solid var(--color-border-default)' }}
      />
    </div>
  );
}

export default {
  title: 'Layout/Nav',
  component: Nav,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'DL_ Nav — 68px, sticky, top 0. Mark [DL_]. Desktop links inline. Below 1280, Menu opens an overlay panel. See the Guidelines story for full rules.',
      },
    },
  },
  argTypes: {
    activeLink: {
      control: 'select',
      options: ['Work', 'Process', 'About', 'Articles', 'Contact'],
      description: 'Current-page link, shown in terracotta',
    },
    showStatus: {
      control: 'boolean',
      description: 'Show Open to Work. No effect in the Mobile bar.',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Uncontrolled initial open state.',
    },
    cvHref: { control: 'text' },
  },
};

export const Default = {
  args: { activeLink: 'Work' },
};

export const ActiveOnProcess = {
  args: { activeLink: 'Process' },
};

export const DesktopDefault = {
  args: { activeLink: 'Work' },
  decorators: [Shell],
  parameters: { viewport: { defaultViewport: 'dl1280' } },
};

export const DesktopHover = {
  args: { activeLink: 'Work' },
  decorators: [Shell],
  parameters: {
    viewport: { defaultViewport: 'dl1280' },
    docs: {
      description: {
        story: 'Hover is CSS only (`desktop:hover:text-accent-hover` on non-active links). @storybook/test is not installed, so there is no play function.',
      },
    },
  },
};

export const Tablet = {
  args: { activeLink: 'Work' },
  decorators: [Shell],
  parameters: { viewport: { defaultViewport: 'dl768' } },
};

export const TabletOpen = {
  args: { activeLink: 'Work', defaultOpen: true },
  decorators: [Shell],
  parameters: { viewport: { defaultViewport: 'dl768' } },
};

export const Mobile = {
  args: { activeLink: 'Work' },
  decorators: [Shell],
  parameters: { viewport: { defaultViewport: 'dl375' } },
};

export const MobileOpen = {
  args: { activeLink: 'Work', defaultOpen: true },
  decorators: [Shell],
  parameters: { viewport: { defaultViewport: 'dl375' } },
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
