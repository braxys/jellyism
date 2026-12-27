# Jellyism v2.0

**A joyful, translucent, bouncy UI design language & interactive documentation site.**

Jellyism v2 rebuilds the project as a full multi-page design reference (inspired by the clarity and copy-paste utility of NeoBrutalism docs) built around authentic **5-layer translucent jelly material**, spring-bounce physics, unique hover/click effects, and a live fruit-flavor theme studio.

> Looking for the earlier vanilla HTML/CSS v0.1 prototype? It is preserved in git history under the `v0.1-archive` tag.

## Highlights

- **Light Cream & Dark Berry Themes** — Bright pastel Milk Pudding Cream (`#FFF9F5`) by default with a one-click Dark Berry Mode (`#160D29`) toggle.
- **5-Layer Translucent Jelly Material** — Semi-transparent gradient, backdrop blur refraction, subsurface inner glow, curved specular gloss pill, and colored caustic shadows.
- **Signature Fun Effects** — Multi-bounce wobble hover, cursor-tracking specular shine & 3D magnetic tilt, volume-preserving press squish, SVG gooey metaball morphing (`#jelly-goo`), bubble-pop click bursts, eye-tracking kawaii mascot (**Jelli**), and optional Web Audio bloop sound FX.
- **12 Canonical Components** — Button, Card, Badge, Input & Textarea, Switch & Checkbox, Tabs, Slider, Dialog, Alert & Toast, Tooltip, Accordion, and Progress & Avatar.
- **Live Flavor Customizer** — Switch between **Strawberry Pop**, **Matcha Lime**, **Blueberry Soda**, **Peach Mango**, and **Grape Gummy**, tweak radius/gloss/translucency/wobble/spring speed live across the entire site, check WCAG contrast, and export **CSS Variables**, **Vanilla CSS**, **Tailwind v4**, or **JSON**.

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- Lucide Icons
- Fredoka + Nunito + JetBrains Mono

## Routes

- `/` — Interactive landing showcase & bento playground
- `/docs` — Introduction & interactive 5-Layer Material Dissector
- `/docs/installation` — Fonts, CSS tokens & SVG goo filter setup
- `/docs/material-physics` — Interactive spring curve lab
- `/docs/effects` — Effects & Hover Lab (including Gooey Metaball Sandbox)
- `/docs/flavors` — Live Flavor Customizer & code exporter
- `/docs/components` — Searchable catalog of all 12 components
- `/docs/components/:slug` — Individual component docs with Preview / React / HTML+CSS tabs

## Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm test         # Run flavor engine unit tests (node --test)
npm run build    # Build production bundle
npm run preview  # Preview production build
```
