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

const typeSizes = ['hero-fira', 'hero-bold'];
const typeSizeExpect = {
  'hero-fira-size-mobile': '32px',
  'hero-fira-size-tablet': '48px',
  'hero-fira-size-desktop': '64px',
  'hero-bold-size-mobile': '40px',
  'hero-bold-size-tablet': '56px',
  'hero-bold-size-desktop': '80px',
};
for (const [name, value] of Object.entries(typeSizeExpect)) {
  const needle = `--type-${name}: ${value}`;
  if (!css.includes(needle)) {
    throw new Error(`Expected ${needle} in ${cssPath}`);
  }
}

const typeStyleExpect = [
  "--type-hero-fira-font-family: 'Fira Code'",
  '--type-hero-fira-font-weight: 450',
  '--type-hero-fira-font-size: var(--type-hero-fira-size)',
  '--type-hero-fira-line-height: 105%',
  '--type-hero-fira-letter-spacing: -0.025em',
  '--type-hero-bold-font-family: Inter',
  '--type-hero-bold-font-weight: 800',
  '--type-hero-bold-font-size: var(--type-hero-bold-size)',
  '--type-hero-bold-line-height: 110%',
  '--type-heading-fira-font-weight: 400',
  '--type-heading-fira-font-size: 48px',
  '--type-heading-fira-line-height: 115%',
  '--type-heading-fira-letter-spacing: -0.01em',
];
for (const needle of typeStyleExpect) {
  if (!css.includes(needle)) {
    throw new Error(`Expected ${needle} in ${cssPath}`);
  }
}

const radiusLines = radiusAliases
  .map((name) => `  --radius-${name}: var(--radius-${name}-default); /** Alias of radius/${name}/default */`)
  .join('\n');

const layoutDefault = layoutProps
  .map((prop) => `  --layout-${prop}: var(--layout-${prop}-mobile); /** layout/${prop}. Mobile default */`)
  .join('\n');

const typeSizeDefault = typeSizes
  .map((name) => `  --type-${name}-size: var(--type-${name}-size-mobile); /** type/${name}/size. Mobile default */`)
  .join('\n');

function layoutOverride(mode) {
  return layoutProps
    .map((prop) => `    --layout-${prop}: var(--layout-${prop}-${mode}); /** layout/${prop} ${mode} */`)
    .join('\n');
}

function typeSizeOverride(mode) {
  return typeSizes
    .map((name) => `    --type-${name}-size: var(--type-${name}-size-${mode}); /** type/${name}/size ${mode} */`)
    .join('\n');
}

function responsiveOverride(mode) {
  return `${layoutOverride(mode)}\n${typeSizeOverride(mode)}`;
}

const media = `@media (min-width: 768px) {
  :root {
${responsiveOverride('tablet')}
  }
}

@media (min-width: 1280px) {
  :root {
${responsiveOverride('desktop')}
  }
}
`;

const cssClosed = css.replace(/\s*$/, '');
if (!cssClosed.endsWith('}')) {
  throw new Error(`${cssPath} did not end with a closing brace`);
}
fs.writeFileSync(
  cssPath,
  `${cssClosed.slice(0, -1)}\n${radiusLines}\n${layoutDefault}\n${typeSizeDefault}\n}\n${media}`,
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
  'TypeHeroFiraFontFamily',
  'TypeHeroFiraFontWeight',
  'TypeHeroFiraFontSize',
  'TypeHeroFiraLineHeight',
  'TypeHeroFiraLetterSpacing',
  'TypeHeroFiraSizeMobile',
  'TypeHeroFiraSizeTablet',
  'TypeHeroFiraSizeDesktop',
  'TypeHeroBoldSizeMobile',
  'TypeHeroBoldSizeTablet',
  'TypeHeroBoldSizeDesktop',
];
for (const name of jsExports) {
  if (!js.includes(`export const ${name}`)) {
    throw new Error(`Missing export ${name} in ${jsPath}`);
  }
}

const typeJsExpect = [
  'export const TypeHeroFiraFontWeight = "450"',
  'export const TypeHeroFiraFontSize = "var(--type-hero-fira-size)"',
  'export const TypeHeroFiraLineHeight = "105%"',
  'export const TypeHeroFiraLetterSpacing = "-0.025em"',
  'export const TypeHeroFiraSizeMobile = "32px"',
  'export const TypeHeroFiraSizeTablet = "48px"',
  'export const TypeHeroFiraSizeDesktop = "64px"',
  'export const TypeHeroBoldFontSize = "var(--type-hero-bold-size)"',
  'export const TypeHeroBoldLineHeight = "110%"',
  'export const TypeHeroBoldSizeMobile = "40px"',
  'export const TypeHeroBoldSizeTablet = "56px"',
  'export const TypeHeroBoldSizeDesktop = "80px"',
];
for (const needle of typeJsExpect) {
  if (!js.includes(needle)) {
    throw new Error(`Expected ${needle} in ${jsPath}`);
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
