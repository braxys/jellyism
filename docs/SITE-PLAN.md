# Jellyism reference site plan

## Product goal

Help a designer or developer understand Jellyism quickly, feel the interaction through a hands-on example, and leave with practical guidance they can use in a real interface.

## Audience

- Interface designers exploring tactile visual language.
- Front-end developers implementing responsive, soft-feeling controls.
- Product teams deciding where expressive motion belongs.
- Contributors who want to review or extend the proposed standard.

## Site principles

- The site demonstrates Jellyism while documenting it.
- Reading and navigation remain conventional, even when the examples are playful.
- Every interactive specimen has a visible label, keyboard path, and reduced-motion mode.
- Code is copyable, framework-independent, and accompanied by usage notes.
- Proposed guidance and stable guidance have visibly different status labels.

## Information architecture

### Home / Definition

Hero copy direction: **“Interfaces with a little give.”**

Supporting copy: **“Jellyism is a design language for soft surfaces and responsive motion—interfaces that feel touchable without getting in the way.”**

Hero interaction: one large button or soft body that visitors can press, hold, and release. Include an explicit reduced-motion preview control.

Primary actions: **Explore the playground** and **Read the principles**.

### 01 — Definition

- Working definition and scope.
- Visual, behavioral, and system layers.
- Related terms and distinction from claymorphism, neumorphism, glassmorphism, and generic rounded UI.
- Sources and uncertainty notes for historical claims.

### 02 — Principles

Explain material/behavior agreement, stable content, volume preservation, input-driven motion, motion budget, accessibility, and performance.

### 03 — Material anatomy

Interactive breakdown of fill, highlight, rim, underside, inner shadow, outer shadow, radius, and decorative blobs. Let users toggle layers and inspect tokens.

### 04 — Motion grammar

Live Rest → Hover → Focus → Press → Held → Release → Reduced Motion demos. Support pointer, touch, and keyboard interaction; do not make hover the only path.

### 05 — Components

Each component page includes purpose, anatomy, states, responsive behavior, accessibility requirements, code recipe, and anti-patterns.

Initial component set:

1. Button and icon button.
2. Card and interactive tile.
3. Input and textarea.
4. Switch and checkbox.
5. Tabs and segmented control.
6. Dialog or drawer.

Expand the catalogue after these six prove the system.

### 06 — Playground

Controls for fill, rim, radius, highlight, depth, press deformation, and motion preset. Show the component in rest, focus, press, held, release, and reduced-motion states. Provide CSS variables, CSS, HTML, and JSON output.

Playground must explain when settings undermine legibility, cause layout collision, or make motion too intense.

### 07 — Tokens and implementation

- Semantic color and material tokens.
- Shape and depth scale.
- Motion presets and reduced-motion mapping.
- Vanilla HTML/CSS as the canonical implementation.
- Framework adapters later, based on community demand.

### 08 — Accessibility and performance

- Keyboard operation, visible focus, labels, target size, contrast, forced-colors, and reduced motion.
- Stable layout during animation.
- Guidance on when a CSS transform is enough and when simulation costs are justified.

### 09 — Usage guide

Where Jellyism works well, where to moderate it, and how to keep forms, long reading, dense data, and high-frequency actions calm.

### 10 — Ecosystem and contribute

- Related libraries and examples, with affiliation/status clearly stated.
- Contribution instructions, issue/PR links, changelog, and design decisions.
- Specification version and maturity status.

## MVP scope

### In

- Responsive documentation site shell.
- Definition, principles, material anatomy, motion grammar, and usage guidance.
- Six canonical components.
- Hands-on playground with a small set of meaningful controls.
- Copyable vanilla CSS/HTML and draft tokens.
- Dark grape art direction and an accessible reduced-motion path.
- Project status, sources, contribution path, and decision log.

### Later

- Full component catalogue.
- Light theme.
- Figma library and token export formats beyond JSON.
- Framework-specific component packages.
- Community showcase and translations.
- Historical timeline, once sources support a careful account.

## Success criteria

- A first-time visitor can describe Jellyism after reading the definition.
- The differences from claymorphism and neumorphism are demonstrable, not just asserted.
- Six components share a coherent material and interaction grammar.
- Every component has keyboard and reduced-motion behavior.
- Code examples work without requiring a framework.
- The site is usable on narrow screens and with touch input.
- Proposed rules, sources, and contribution status are transparent.
