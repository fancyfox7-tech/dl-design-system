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
