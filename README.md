# Jellyism

An open UI design language and interactive documentation site for soft, translucent, tactile interfaces.

Jellyism defines a five-layer satin jelly material system paired with restrained, volume-preserving spring feedback. Every component ships with a live preview stage, copyable React and HTML/CSS snippets, and built-in keyboard and reduced-motion support.

| Light Mode (Strawberry Pop) | Dark Berry Mode (Blueberry Soda) |
| --- | --- |
| ![Jellyism light mode preview](.github/assets/preview-light.png) | ![Jellyism dark berry mode preview](.github/assets/preview-dark.png) |

## Material System

A Jellyism surface is built from five lightweight CSS layers:

1. **Translucent fill** — diagonal gradient tinted by the active flavor palette.
2. **Backdrop refraction** — `backdrop-filter: blur(12px) saturate(1.4)` to let soft background color bleed through.
3. **Subsurface inner glow** — gentle bottom inner shadow that suggests diffused light inside the gel.
4. **Satin glint** — thin curved top highlight and dewdrop accent scaled by `--jelly-gloss` (default `0.42`).
5. **Colored caustic shadow** — tinted outer depth instead of flat grey or black shadows.

Interaction timing uses a damped CSS `linear()` spring curve (`--jelly-boing`) so presses compress slightly along the vertical axis while widening horizontally, then settle cleanly without shifting surrounding layout.

Typography pairs **Bagel Fat One** (weight `400`) for display headings with **Figtree** for body copy and form labels, plus **JetBrains Mono** for tokens and code blocks.

## Flavor Palettes

Switching a flavor transitions the entire canvas, ink tone, and gel surface smoothly via `@property` color registration. Every preset is tested to keep label contrast at or above WCAG AA (`4.5:1`).

| Flavor | Milk Canvas | Ink | Primary Fill | Light | Deep | Label on Fill |
| --- | --- | --- | --- | --- | --- | --- |
| Strawberry Pop | `#fff4f5` | `#57061f` | `#e0174a` | `#ff9fb2` | `#aa0e36` | `#ffffff` |
| Matcha Lime | `#f8ffe6` | `#1d3d00` | `#4fa800` | `#b4e356` | `#337500` | `#142900` |
| Blueberry Soda | `#f1f8ff` | `#052a55` | `#0b7df0` | `#8ec5ff` | `#0756b0` | `#041d3c` |
| Peach Mango | `#fff5ea` | `#571d00` | `#f76a00` | `#ffb066` | `#c44d00` | `#2d0e00` |
| Grape Gummy | `#f8f2ff` | `#2f0c5e` | `#8f35e6` | `#c9a2ff` | `#631bb0` | `#ffffff` |

## Components

Twelve reference components live in `src/components/jelly/` and are documented under `/docs/components/:slug`:

- **Actions & Surfaces:** Button, Card, Badge
- **Forms:** Input & Textarea, Switch & Checkbox, Slider
- **Navigation & Disclosure:** Tabs, Accordion
- **Overlays & Feedback:** Dialog, Alert & Toast, Tooltip, Progress & Avatar

Each component doc page provides a **Preview** tab (with background switcher and local flavor override), **React** and **HTML + CSS** copy tabs, an API/props table, and accessibility notes.

## Routes

| Path | Description |
| --- | --- |
| `/` | Showcase landing page with interactive hero stage, editorial ticker, style comparison, and bento playground |
| `/docs` | Introduction, core principles, and interactive 5-Layer Material Dissector |
| `/docs/installation` | Fonts, base CSS variables, and optional SVG goo filter setup |
| `/docs/material-physics` | Side-by-side comparison of `Snappy`, `Bouncy`, `Wobbly`, and `Pudding` spring curves |
| `/docs/effects` | Effects & Hover Lab: per-letter heading hover, wobble hover, spotlight tilt, SVG gooey metaballs, bubble-pop clicks, and optional Web Audio sounds |
| `/docs/flavors` | Live Flavor Customizer with WCAG contrast indicator and CSS Variables / Vanilla CSS / Tailwind v4 / JSON exports |
| `/docs/components` | Searchable catalog of all 12 components |
| `/docs/components/:slug` | Individual component documentation page |

## Accessibility

- Label contrast for all 5 presets is enforced by unit tests (`>= 4.5:1`).
- Interactive controls use native HTML semantics and clear `:focus-visible` outlines.
- `filter: url(#jelly-goo)` is applied only to `aria-hidden="true"` visual shape layers so text remains sharp.
- Honors `prefers-reduced-motion: reduce` and includes a manual Reduced Motion toggle inside the Flavor Customizer.
- Optional Web Audio sound effects default to **off**.

See [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) for details.

## Install via shadcn CLI

No cloning required. Add a Jellyism flavor style or individual component straight into your project using the static registry hosted under `/r/`:

```bash
# New project (writes tokens, satin jelly CSS, core runtime, and Button)
npx shadcn@latest init https://jellyism.vercel.app/r/styling/strawberry.json

# Existing project: merge styling
npx shadcn@latest add https://jellyism.vercel.app/r/styling/blueberry.json

# Add an individual component (pulls jelly-core automatically when needed)
npx shadcn@latest add https://jellyism.vercel.app/r/card.json
```

Available flavor styles: `strawberry`, `matcha`, `blueberry`, `peach`, `grape`.

## Quick Start

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # Start local Vite dev server
npm test         # Run flavor engine & contrast unit tests
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Project Structure

```text
.
├── .github/assets/         # Light & Dark Berry preview screenshots
├── docs/                   # Accessibility notes and changelog
├── src/
│   ├── components/
│   │   ├── docs/           # CodeBlock and ComponentPreview stage
│   │   ├── jelly/          # 12 canonical Jellyism components
│   │   ├── layout/         # Navbar, Footer, and DocsLayout
│   │   ├── JellyBackground.jsx
│   │   ├── JellyGooFilter.jsx
│   │   ├── JellyMascot.jsx
│   │   └── JellyText.jsx
│   ├── context/            # Global theme, flavor, and motion state
│   ├── data/               # Navigation config and component registry
│   ├── hooks/              # Pointer tilt and bubble-pop hooks
│   ├── pages/              # Documentation and showcase pages
│   ├── styles/             # Core satin jelly CSS and Tailwind v4 theme
│   └── utils/              # Flavor color engine and Web Audio synth
├── tests/                  # Node built-in unit tests
├── vercel.json             # SPA route fallback for Vercel deployments
└── vite.config.js
```

## Deployment

The project builds to a static bundle in `dist/` and includes a `vercel.json` rewrite so deep links such as `/docs/components/button` resolve cleanly on Vercel.

## Previous Version

The earlier vanilla HTML/CSS/JS v0.1 prototype is preserved in git history under the `v0.1-archive` tag:

```bash
git checkout v0.1-archive
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). No license is recorded yet, so feedback, accessibility reports, and design proposals are welcome via issues.
