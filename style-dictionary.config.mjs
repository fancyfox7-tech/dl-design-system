import StyleDictionary from 'style-dictionary';
import fs from 'node:fs';

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/tokens/',
      files: [
        {
          destination: 'variables.css',
          format: 'css/variables',
          options: {
            outputReferences: true
          }
        }
      ]
    },
    js: {
      transformGroup: 'js',
      buildPath: 'src/tokens/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/es6'
        }
      ]
    }
  }
});

await sd.buildAllPlatforms();

// Figma semantic radius names end in /default (radius/card/default).
// Keep the previous CSS variables and JS exports as aliases.
const radiusAliases = ['button', 'card', 'tag', 'input'];

const cssPath = 'src/tokens/variables.css';
let css = fs.readFileSync(cssPath, 'utf8');
for (const name of radiusAliases) {
  if (!css.includes(`--radius-${name}-default`)) {
    throw new Error(`Missing --radius-${name}-default in ${cssPath}`);
  }
}

const layoutProps = ['breakpoint', 'columns', 'gutter', 'margin', 'container-max', 'section-spacing'];
for (const mode of ['mobile', 'tablet', 'desktop']) {
  for (const prop of layoutProps) {
    const variable = `--layout-${prop}-${mode}`;
    if (!css.includes(variable)) {
      throw new Error(`Missing ${variable} in ${cssPath}`);
    }
  }
  const columns = css.match(new RegExp(`--layout-columns-${mode}:\\s*([^;]+);`));
  if (!columns || /px|em|rem/.test(columns[1])) {
    throw new Error(`layout/columns ${mode} must be unitless, got ${columns ? columns[1] : 'nothing'}`);
  }
}

const aliasExpect = {
  'gutter-mobile': 'var(--space-4)',
  'gutter-tablet': 'var(--space-6)',
  'gutter-desktop': 'var(--space-6)',
  'margin-mobile': 'var(--space-6)',
  'margin-tablet': 'var(--space-10)',
  'margin-desktop': 'var(--space-16)',
  'section-spacing-mobile': 'var(--space-12)',
  'section-spacing-tablet': 'var(--space-16)',
  'section-spacing-desktop': 'var(--space-20)',
};
for (const [name, value] of Object.entries(aliasExpect)) {
  const needle = `--layout-${name}: ${value}`;
  if (!css.includes(needle)) {
    throw new Error(`Expected ${needle} in ${cssPath}`);
  }
}

if (!css.includes('--layout-breakpoint-mobile: 375px')) {
  throw new Error('Expected --layout-breakpoint-mobile: 375px');
}
if (!css.includes('--layout-breakpoint-tablet: 768px')) {
  throw new Error('Expected --layout-breakpoint-tablet: 768px');
}
if (!css.includes('--layout-breakpoint-desktop: 1280px')) {
  throw new Error('Expected --layout-breakpoint-desktop: 1280px');
}
if (!css.includes('--layout-container-max-desktop: 1152px')) {
  throw new Error('Expected --layout-container-max-desktop: 1152px');
}
if (!css.includes('--layout-container-max-mobile: 0px') && !css.includes('--layout-container-max-mobile: 0;')) {
  throw new Error('Expected fluid layout/container-max mobile value 0');
}
if (/max-width:\s*0/.test(css)) {
  throw new Error('Never emit max-width: 0. container-max 0 means fluid');
}

if (!css.includes('--motion-duration-pulse: 1000ms') && !css.includes('--motion-duration-pulse: 1s')) {
  throw new Error('Missing motion/duration/pulse');
}
if (!css.includes('cubic-bezier(0, 0, 0.2, 1)')) {
  throw new Error('Missing motion/easing/pulse');
}
if (!css.includes('--color-status-live: var(--primitive-green-live)')) {
  throw new Error('color/status/live must alias primitive/green-live');
}
if (!css.includes('--color-status-live-core: var(--primitive-green-500)')) {
  throw new Error('color/status/live-core must alias primitive/green-500');
}
if (!css.includes('--primitive-green-live: #4ade80') && !css.includes('--primitive-green-live: #4ADE80')) {
  throw new Error('Missing primitive/green-live');
}
if (!css.includes('--primitive-green-500: #22c55e') && !css.includes('--primitive-green-500: #22C55E')) {
  throw new Error('Missing primitive/green-500');
}

const radiusLines = radiusAliases
  .map((name) => `  --radius-${name}: var(--radius-${name}-default); /** Alias of radius/${name}/default */`)
  .join('\n');

const layoutDefault = layoutProps
  .map((prop) => `  --layout-${prop}: var(--layout-${prop}-mobile); /** layout/${prop}. Mobile default */`)
  .join('\n');

function layoutOverride(mode) {
  return layoutProps
    .map((prop) => `    --layout-${prop}: var(--layout-${prop}-${mode}); /** layout/${prop} ${mode} */`)
    .join('\n');
}

const media = `@media (min-width: 768px) {
  :root {
${layoutOverride('tablet')}
  }
}

@media (min-width: 1280px) {
  :root {
${layoutOverride('desktop')}
  }
}
`;

const cssClosed = css.replace(/\s*$/, '');
if (!cssClosed.endsWith('}')) {
  throw new Error(`${cssPath} did not end with a closing brace`);
}
fs.writeFileSync(
  cssPath,
  `${cssClosed.slice(0, -1)}\n${radiusLines}\n${layoutDefault}\n}\n${media}`,
);

const jsPath = 'src/tokens/tokens.js';
const js = fs.readFileSync(jsPath, 'utf8');
const jsExports = [
  'LayoutMarginMobile',
  'LayoutMarginTablet',
  'LayoutMarginDesktop',
  'LayoutGutterMobile',
  'LayoutGutterTablet',
  'LayoutGutterDesktop',
  'LayoutColumnsMobile',
  'LayoutColumnsTablet',
  'LayoutColumnsDesktop',
  'LayoutContainerMaxMobile',
  'LayoutContainerMaxTablet',
  'LayoutContainerMaxDesktop',
  'LayoutSectionSpacingMobile',
  'LayoutSectionSpacingTablet',
  'LayoutSectionSpacingDesktop',
  'LayoutBreakpointMobile',
  'LayoutBreakpointTablet',
  'LayoutBreakpointDesktop',
  'MotionDurationPulse',
  'MotionEasingPulse',
  'ColorStatusLive',
  'ColorStatusLiveCore',
  'PrimitiveGreenLive',
  'PrimitiveGreen500',
];
for (const name of jsExports) {
  if (!js.includes(`export const ${name}`)) {
    throw new Error(`Missing export ${name} in ${jsPath}`);
  }
}

const jsAliasLines = radiusAliases.map((name) => {
  const pascal = name.charAt(0).toUpperCase() + name.slice(1);
  const canonical = `Radius${pascal}Default`;
  if (!js.includes(`export const ${canonical}`)) {
    throw new Error(`Missing export ${canonical} in ${jsPath}`);
  }
  return `export const Radius${pascal} = ${canonical}; // Alias of radius/${name}/default`;
});
fs.writeFileSync(jsPath, `${js.replace(/\s*$/, '')}\n${jsAliasLines.join('\n')}\n`);
