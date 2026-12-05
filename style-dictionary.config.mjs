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
const css = fs.readFileSync(cssPath, 'utf8');
for (const name of radiusAliases) {
  if (!css.includes(`--radius-${name}-default`)) {
    throw new Error(`Missing --radius-${name}-default in ${cssPath}`);
  }
}

const aliasLines = radiusAliases
  .map((name) => `  --radius-${name}: var(--radius-${name}-default); /** Alias of radius/${name}/default */`)
  .join('\n');

const cssClosed = css.replace(/\s*$/, '');
if (!cssClosed.endsWith('}')) {
  throw new Error(`${cssPath} did not end with a closing brace`);
}
fs.writeFileSync(cssPath, `${cssClosed.slice(0, -1)}\n${aliasLines}\n}\n`);

const jsPath = 'src/tokens/tokens.js';
const js = fs.readFileSync(jsPath, 'utf8');
const jsAliasLines = radiusAliases.map((name) => {
  const pascal = name.charAt(0).toUpperCase() + name.slice(1);
  const canonical = `Radius${pascal}Default`;
  if (!js.includes(`export const ${canonical}`)) {
    throw new Error(`Missing export ${canonical} in ${jsPath}`);
  }
  return `export const Radius${pascal} = ${canonical}; // Alias of radius/${name}/default`;
});
fs.writeFileSync(jsPath, `${js.replace(/\s*$/, '')}\n${jsAliasLines.join('\n')}\n`);
