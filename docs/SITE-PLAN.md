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

The 0.1 slice ships this order. Items marked later are planned, not built.

### Home

Hero copy direction: **“Interfaces with a little give.”**

Supporting copy: **“Jellyism is a design language for soft surfaces and responsive motion—interfaces that feel touchable without getting in the way.”**

Hero interaction: one large button that visitors can press, hold, and release. Include an explicit reduced-motion preview control. A status strip directly under the hero states the release maturity and what is still open.

Primary actions: **Explore the playground** and **Read the principles**.

### 01 — Definition

- Working definition and scope.
- Visual, behavioral, and system layers.
- Related terms and distinction from claymorphism, neumorphism, glassmorphism, and generic rounded UI.
- Sources and uncertainty notes for historical claims.

### 02 — Principles

Explain material/behavior agreement, stable content, volume preservation, input-driven motion, motion budget, accessibility, and performance.

### 03 — Material anatomy

Breakdown of fill, highlight, rim, underside, inner shadow, outer shadow, radius, and decorative blobs, plus the draft token table. Interactive layer toggles are later.

### 04 — Motion grammar

Rest → Hover → Focus → Press → Held → Release → Cancel → Disabled → Reduced motion, documented as a matrix. Live state demos beyond the button are later.

### 05 — Playground

Controls for fill, accent, rim, radius, highlight, depth, squash, and motion preset, plus a reduced-motion preview. Live button and card preview. Copyable CSS variables, HTML, self-contained CSS, and JSON output. Warnings explain when settings undermine legibility, cause clipping, or make motion too intense.

### 06–10 — Canonical specimens

Each specimen includes purpose, anatomy, states, responsive behavior, accessibility requirements, code recipe, and anti-patterns.

1. Button and icon button (the button specimen is the hero demo and button guide; the card is section 06).
2. Card and interactive tile (section 06).
3. Input and textarea (section 07).
4. Switch and checkbox (section 08).
5. Tabs and segmented control (section 09).
6. Dialog or drawer (section 10).

Expand the catalogue after these six prove the system.

### 11 — Feedback and contribution

- Project status strip and maturity labels.
- Issues-only contribution path while no license is recorded.
- Links to the decision log, accessibility review, and changelog.

### Later

- Semantic token reference and implementation guide.
- Accessibility and performance section on the page.
- Usage guide for forms, long reading, dense data, and high-frequency actions.
- Related libraries and examples, with affiliation/status clearly stated.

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
