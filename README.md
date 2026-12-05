# DL_ Design System

Agentic design system for [desilazova.com](https://desilazova.com) — personal portfolio of Desi Lazova, Lead Product Designer.

## Stack

Figma → Style Dictionary → React + Tailwind → Storybook → GitHub Pages

## Quick start

```bash
npm install
npm run tokens:build   # generates CSS variables from tokens
npm run dev            # starts Storybook at localhost:6006
```

## Use in another project

The app needs React 18. One stylesheet ships the tokens and the component classes, so the app does not need Tailwind.

```bash
npm install github:fancyfox7-tech/dl-design-system
```

The install includes `AGENTS.md`, `CLAUDE.md`, `src/metadata`, and the generated token files `src/tokens/variables.css` and `src/tokens/tokens.js`. Before composing pages, read `node_modules/dl-design-system/AGENTS.md`, `node_modules/dl-design-system/CLAUDE.md`, and `node_modules/dl-design-system/src/metadata/*.json`.

The rule against test pages, demo pages, and composed screens applies to this design system repository only. Composing pages in your own repository is the intended use.

```jsx
import 'dl-design-system/styles.css';
import { Button, Tag, Nav, Footer, Section, CaseStudyCard } from 'dl-design-system';

export default function Page() {
  return (
    <>
      <Nav />
      <Section>
        <CaseStudyCard
          index="01"
          title="Project · context"
          summary="One line."
          tags={['Research']}
        />
        <Button>Get in touch</Button>
        <Tag>Design</Tag>
      </Section>
      <Footer />
    </>
  );
}
```

## Structure

```
tokens/              ← design tokens (DTCG format)
src/tokens/          ← generated CSS variables + Tailwind tokens
src/components/      ← React components
stories/             ← Storybook stories
.storybook/          ← Storybook config
CLAUDE.md            ← AI-readable system instructions
```

## Token pipeline

Edit `tokens/*.json` → run `npm run tokens:build` → CSS variables regenerate → components update automatically.

## Deployment

Push to `main` → GitHub Actions builds tokens + Storybook → deploys to GitHub Pages.

## Open questions

Do not decide these in code. Figma is the source of truth.

1. Status in Mobile open: Figma top 19 (implemented); Des wrote 24.
2. CaseStudyCard at 375: no Figma variant (Vertical drawn at 480, Horizontal at 440).
3. Scrim colour/opacity is a local 40% of `var(--color-bg-inverse)` (P-13 pending, no token).
4. Live site uses 92% white + backdrop blur. Nav keeps `color/bg/default`. No blur. No translucency.
