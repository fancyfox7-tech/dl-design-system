import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Storybook imports this file. Library mode would replace that build, so it
// applies only when running `vite build` directly.
const lifecycle = `${process.env.npm_lifecycle_event || ''} ${process.env.npm_lifecycle_script || ''}`;
const isStorybook =
  process.env.STORYBOOK === 'true' ||
  lifecycle.includes('storybook') ||
  process.argv.some((arg) => arg.includes('storybook'));

const entry = fileURLToPath(new URL('./src/index.js', import.meta.url));

export default defineConfig(
  isStorybook
    ? {}
    : {
        plugins: [react()],
        build: {
          lib: {
            entry,
            name: 'DLDesignSystem',
            formats: ['es'],
            fileName: 'dl-design-system',
          },
          rollupOptions: {
            external: ['react', 'react-dom', 'react/jsx-runtime'],
          },
        },
      },
);
