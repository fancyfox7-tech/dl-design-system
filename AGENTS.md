# DL_ Design System

## Using this package in another project

Install the package. This repository is not required.

```bash
npm install github:fancyfox7-tech/dl-design-system
```

```jsx
import 'dl-design-system/styles.css';
import { Button, Tag, Nav, Footer, Section, CaseStudyCard } from 'dl-design-system';
```

Before composing pages, read `node_modules/dl-design-system/AGENTS.md`, `node_modules/dl-design-system/CLAUDE.md`, and `node_modules/dl-design-system/src/metadata/*.json`. Generated tokens are in `node_modules/dl-design-system/src/tokens/variables.css` and `node_modules/dl-design-system/src/tokens/tokens.js`. The stylesheet that ships the same variables and the component classes is `dl-design-system/styles.css`.

The rule against test pages, demo pages, and composed screens applies to this design system repository only. Composing pages in a consumer repository is the intended use.

Figma is the source of truth (DL_SimpleDesign_System, file `z2yczJSYNIOVG4quzlmd5Y`).

Read `CLAUDE.md` and `src/metadata/*.json` before generating a component.

## Ground rules

- Accent only `#A63D1F`. Text only `#302B2B`. Buttons are pills. No italic. Sentence case (`DL_` excepted). Terracotta is punctuation, one per viewport.
- Reuse Button and Tag. No new components beyond the metadata. No new visual directions. Placeholder text only.
- No test page, demo page, or composed screen. Stories show the component only.
- Never hardcode a value that has a token. Use `var(--…)`.
- Do not edit or publish Figma. Do not change Portfolio-DL-2026 or desilazova.com.
- Do not add a Pages workflow. `.github/workflows/deploy.yml` already deploys Storybook on push to main.

## Token pipeline

`tokens/*.json` → `npm run tokens:build` (Style Dictionary) → `src/tokens/variables.css` + `src/tokens/tokens.js` → Tailwind → components.

Breakpoints, mobile-first: Mobile 375–767, Tablet 768–1279, Desktop 1280+. Tailwind screens: `tablet` 768px, `desktop` 1280px.

| Figma | CSS | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| layout/breakpoint | `var(--layout-breakpoint)` | 375px | 768px | 1280px |
| layout/columns | `var(--layout-columns)` | 4 | 8 | 12 |
| layout/gutter | `var(--layout-gutter)` | `var(--space-4)` 16 | `var(--space-6)` 24 | `var(--space-6)` 24 |
| layout/margin | `var(--layout-margin)` | `var(--space-6)` 24 | `var(--space-10)` 40 | `var(--space-16)` 64 |
| layout/container-max | `var(--layout-container-max)` | 0 fluid | 0 fluid | 1152px |
| layout/section-spacing | `var(--layout-section-spacing)` | `var(--space-12)` 48 | `var(--space-16)` 64 | `var(--space-20)` 80 |
| type/hero-fira/size | `var(--type-hero-fira-size)` | 32px | 48px | 64px |
| type/hero-bold/size | `var(--type-hero-bold-size)` | 40px | 56px | 80px |

`layout/container-max` 0 means fluid. Never emit `max-width: 0`.

Motion: `var(--motion-duration-pulse)` 1000ms, `var(--motion-easing-pulse)` `cubic-bezier(0, 0, 0.2, 1)`. Status: `var(--color-status-live)`, `var(--color-status-live-core)`. Status text: `var(--color-feedback-success)`.

## Decided rules

- L-01 | all | Mobile 375 to 767, Tablet 768 to 1279, Desktop 1280 and up. Mobile-first. | layout/breakpoint `var(--layout-breakpoint)` (375 / 768 / 1280) | MUST
- L-02 | Nav, closed variants | height 68 | space/4 `var(--space-4)` + Button Outline Small 36 + space/4 | MUST
- L-03 | Nav, all variants | side padding = page margin: Mobile 24, Tablet 40, Desktop 64 | layout/margin `var(--layout-margin)` | MUST
- L-04 | Nav Breakpoint=Desktop (1280+) | links inline and centered; Status shown; Button Download CV shown | Nav Breakpoint=Desktop | MUST
- L-05 | Nav Breakpoint=Tablet (768 to 1279) | links collapsed into Button Menu, which opens Breakpoint=Tablet open; Status shown; Button Download CV shown | Nav Breakpoint=Tablet | MUST
- L-06 | Nav Breakpoint=Mobile (375 to 767) | links, Download CV and Status collapsed (Status hidden in the bar, shown only in Mobile open); bar shows Mark and Button Menu | Nav Breakpoint=Mobile | MUST
- L-07 | Nav Breakpoint=Mobile open | bar stays 68 with Mark and Button Close; panel directly under the bar: links stacked (gap 24), Status, Button Download CV full width | Nav Breakpoint=Mobile open; space/6 `var(--space-6)` | MUST
- L-08 | Nav links, all variants | active link color/accent/default, other links color/text/primary; type/label | color/accent/default `var(--color-accent-default)`, color/text/primary `var(--color-text-primary)` | NEVER recolor
- L-09 | Nav, all variants | bottom stroke 1px | Nav stroke `var(--color-border-default)` | NEVER remove
- L-10 | Nav below 1280 | Button Menu (Outline Small, label Menu) opens the menu panel; Button Close replaces it while open | Button Type=Outline, Size=Small | MUST
- L-11 | Nav below 1280 | inline links in the bar | Nav Breakpoint=Tablet\|Tablet open\|Mobile\|Mobile open | NEVER show
- L-12 | Nav Status | Dot 6x6 = Ring 6x6 (opacity 0.75, behind) + core 6x6, then text Open to Work (type/label); Desktop and Tablet bars, and Mobile open above Download CV; Show status default true | ring color/status/live `var(--color-status-live)`; core color/status/live-core `var(--color-status-live-core)`; text color/feedback/success `var(--color-feedback-success)` | MUST
- L-13 | Footer, all breakpoints | last element on the page; full width; padding 32 | Footer; space/8 `var(--space-8)` | MUST
- L-14 | Footer | tagline split: for people. in accent; top border 1px | color/accent/default `var(--color-accent-default)`; primitive/border-default `var(--color-border-default)` | NEVER change
- L-15 | all | columns: Mobile 4, Tablet 8, Desktop 12 | layout/columns `var(--layout-columns)` | MUST
- L-16 | all | gutter: Mobile 16, Tablet 24, Desktop 24 | layout/gutter `var(--layout-gutter)` | MUST
- L-17 | all | page side margin: Mobile 24, Tablet 40, Desktop 64 | layout/margin `var(--layout-margin)` | MUST
- L-18 | Desktop (1280+); Mobile and Tablet | container max width 1152, centered; Mobile and Tablet fluid (0 means fluid, never a width) | layout/container-max `var(--layout-container-max)` | MUST
- L-19 | all | section spacing: Mobile 48, Tablet 64, Desktop 80 | layout/section-spacing `var(--layout-section-spacing)` | MUST
- L-20 | Nav Mark, all variants | text exactly [DL_] with square brackets | type/mark | MUST
- L-21 | Nav Status ring | pulse: scale 1 to 2, opacity 0.75 to 0 at 75%, 1000 ms, cubic-bezier(0, 0, 0.2, 1), infinite; prefers-reduced-motion no animation | motion/duration/pulse `var(--motion-duration-pulse)`; motion/easing/pulse `var(--motion-easing-pulse)` | MUST
- L-22 | Nav Status | drop shadow as glow; recoloring ring, core or text | none | NEVER
- L-23 | Nav Breakpoint=Mobile open, Tablet open | menu panel opens directly under the 68 bar, overlays page content, height = its content | Nav Breakpoint=Mobile open\|Tablet open | MUST
- L-24 | Nav menu panel | pushing page content down; full-screen menu | none | NEVER
- L-25 | Scrim | covers the whole page below the bar while the menu is open; fill color/bg/inverse at 40% layer opacity (colour and opacity pending, P-13) | color/bg/inverse `var(--color-bg-inverse)` | MUST
- L-26 | Page, menu open | page scroll locked while the menu is open | none | MUST
- L-27 | Nav menu | closes on Button Close, Esc, scrim click and link selection | none | MUST
- L-28 | Nav menu focus | moves into the panel on open, trapped while open, returns to Button Menu on close | none | MUST
- L-29 | Button Menu | aria-expanded (true while open) and aria-controls (id of the panel) | none | MUST
- L-30 | Nav Breakpoint=Tablet open | bar like Tablet with Close instead of Menu; keeps Mark, Status, Download CV; panel holds the links stacked only | Nav Breakpoint=Tablet open | MUST
- L-31 | Nav menu panel | background color/bg/default; bottom stroke 1px; side padding layout/margin; top, bottom and gap space/6 | color/bg/default `var(--color-bg-default)`; layout/margin `var(--layout-margin)`; space/6 `var(--space-6)` | MUST
- L-32 | Nav menu open and close | animation, until P-14 is decided | none | NEVER
- L-33 | Nav menu, any motion | respect prefers-reduced-motion | none | MUST
- L-34 | Nav, all variants | position sticky; top 0; z-index above page content; always visible while scrolling; no hide-on-scroll; no hide-on-idle; no blur; no translucency | color/bg/default `var(--color-bg-default)` | MUST
- T-01 | two-line case study titles | first line(s) Fira Code Regular 400, color/text/heading-fira; last line Inter ExtraBold 800, color/accent/default | type/heading-fira; color/text/heading-fira; color/accent/default | MUST
- T-02 | type/heading-fira | used alone, in body text, or as the terracotta accent line | type/heading-fira | NEVER
- T-03 | home hero punchline | Inter ExtraBold terracotta, one per page | type/hero-bold; color/accent/default | MUST
- T-04 | home hero intro line | Fira Code 450, size type/hero-fira/size, line-height 105%, letter-spacing -2.5%, color/text/primary | type/hero-fira; type/hero-fira/size | MUST
- T-05 | home hero pair | intro 32/48/64, punchline 40/56/80 at 375/768/1280 | type/hero-fira/size; type/hero-bold/size | MUST

## Pending (do not implement)

- P-09 | Nav Tablet, Mobile | Hover state variants | none exist | pending decision
- P-10 | Footer below 768 | layout of mark and tagline (one row, fits at 375) | none | pending decision
- P-11 | Footer, all breakpoints | side padding is 32 (space/8); whether it follows layout/margin | layout/margin `var(--layout-margin)`? | pending decision
- P-12 | Nav Mark, Status text | Figma type/mark is 16px, letter-spacing 0; live is 15px, 0.6px. Figma status text is type/label 14px; live is 11px | none | pending decision
- P-13 | Scrim | colour and opacity: color/bg/inverse at 40% layer opacity is a proposal; no overlay token exists, an alias cannot carry the 40% | color/bg/inverse `var(--color-bg-inverse)` | pending decision
- P-14 | Nav menu open and close animation | no motion token exists; no animation until decided | none | pending decision

## Open questions (do not decide)

- Status in Mobile open: Figma top 19 (implemented); Des wrote 24.
- CaseStudyCard at 375: no Figma variant (Vertical drawn at 480, Horizontal at 440).
- Scrim colour/opacity is a local 40% of `var(--color-bg-inverse)` (P-13, no token).
- Live site uses 92% white + backdrop blur. Nav keeps color/bg/default. No blur. No translucency.
