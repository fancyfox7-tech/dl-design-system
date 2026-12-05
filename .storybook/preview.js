import '../src/tokens/globals.css';
import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport';

const dlViewports = {
  dl375: {
    name: 'dl375',
    styles: { width: '375px', height: '812px' },
    type: 'mobile',
  },
  dl768: {
    name: 'dl768',
    styles: { width: '768px', height: '1024px' },
    type: 'tablet',
  },
  dl1280: {
    name: 'dl1280',
    styles: { width: '1280px', height: '800px' },
    type: 'desktop',
  },
};

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    backgrounds: {
      default: 'DL_ White',
      values: [
        { name: 'DL_ White', value: '#FFFFFF' },
        { name: 'DL_ Surface', value: '#F5F5F5' },
      ],
    },
    viewport: {
      viewports: {
        ...INITIAL_VIEWPORTS,
        ...dlViewports,
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
