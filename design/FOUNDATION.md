# Jellyism design foundation

**Status:** Draft 0.1 — proposed reference; components are canonical v0.1 unless marked experimental.  
**Purpose:** Establish the design principles, visual direction, and interaction grammar for the Jellyism reference site and its examples.

## Maturity labels

- **Proposed** — the specification is a proposal, not an adopted standard.
- **Canonical** — this repository's reference implementation for a component; the source of truth for v0.1 markup, styles, and state contract. Does not claim accessibility validation.
- **Experimental** — exploratory, not yet in the reference implementation.
- **Stable** — validated against the release gate in `docs/ACCESSIBILITY.md`; reserved for a later release.

## Positioning

Jellyism is a proposed design language for tactile, deformable interfaces. Its defining idea is that the interface should feel soft in both appearance and response: a surface looks elastic, then gives a small, believable response when touched.

The project combines:

1. A reference for the design movement.
2. An interaction grammar for press, hold, release, focus, and drag states.
3. An open implementation guide with tokens and practical recipes.

Jellyism is not just a glossy theme, a collection of rounded cards, or a framework-specific component package.

## Core principles

### Material and behavior agree

Gloss, volume, and soft edges establish the material. Input-driven deformation makes the material feel real. A decorative bounce that ignores the user's action does not qualify as Jelly behavior.

### The content stays legible

Text and essential icons remain optically stable while the surface around them changes shape. Long labels and dense content should not be distorted.

### Deformation preserves volume

Pressing makes a surface wider as it becomes shorter. Keep deformation small enough to read as elasticity rather than a layout error; tune by component and input method.

### Motion communicates input

Press feedback begins with the press and remains while held. Release settles the surface. Hover is a subtle enhancement, never the only indication of interactivity.

### Delight has a budget

Choose a few interactions to make tactile. Avoid constant idle wobble and avoid making every control compete for attention.

### Accessibility is a first-class state

Keyboard focus, touch targets, contrast, disabled states, and reduced motion belong in the component design from the start. Reduced motion still receives clear non-motion feedback.

### Performance is part of the feel

Motion should remain responsive on ordinary devices. Prefer transform-based effects for simple components; use more complex simulation only where its added feel justifies its cost.

## Jellyism versus neighboring styles

| Style | What defines it | Difference from Jellyism |
| --- | --- | --- |
| Claymorphism | Puffy, molded surfaces, often matte and still | Jellyism makes input-driven deformation part of the design language |
| Neumorphism | Low-contrast extruded surfaces created with shadows | Jellyism uses a clearer, more expressive material and interaction feedback |
| Glassmorphism | Transparency, blur, and layered glass-like surfaces | Jellyism communicates soft elasticity rather than transparency |
| Generic rounded UI | Large corner radii and friendly shapes | Rounded shape alone does not establish Jelly's material or behavior |

These distinctions are working definitions for this project. The reference site should cite sources and describe contested terminology with care.

## Visual direction

### Overall feel

- Fun, tactile, colorful, and a little weird.
- A deep grape backdrop makes the candy-like material demonstrations pop.
- Soft, inflated forms use glossy highlights and controlled depth.
- Documentation structure stays calm and easy to scan; expressive treatment is concentrated in the hero, specimen components, and playground.
- Decorative blobs or bubbles are used sparingly and never compete with reading.

### Draft color tokens

These values are exploration candidates, not an approved accessible palette. Contrast must be measured for every text and state pairing before implementation.

| Token | Draft value | Intended role |
| --- | --- | --- |
| `--jelly-canvas` | `#170F2E` | Main deep grape background |
| `--jelly-surface` | `#2A1D52` | Raised documentation panels |
| `--jelly-surface-quiet` | `#21163F` | Secondary panel |
| `--jelly-ink` | `#FFF6FF` | Primary text |
| `--jelly-ink-muted` | `#CBBDEE` | Supporting text |
| `--jelly-lime` | `#B4F03C` | Main candy accent |
| `--jelly-pink` | `#FF4FA8` | Secondary accent |
| `--jelly-cyan` | `#3EE0FF` | Links and focus exploration |
| `--jelly-rim` | `#4A3A80` | Surface edge |
| `--jelly-success` | `#5BEA8A` | Success state |
| `--jelly-warning` | `#FFC83D` | Warning state |
| `--jelly-danger` | `#FF5C7A` | Error state |

### Draft shape and material tokens

- Radius scale: 14px / 20px / 28px / 36px / pill.
- Rim: a restrained edge that follows the component silhouette.
- Highlight: top-oriented and kept clear of the label.
- Underside: darker material depth; it must not resemble a detached hard shadow.
- Shadow: layered inner and outer depth, with clear focus indicators kept separate.
- Blob decoration: limited to a few intentional accents per view.

### Typography direction

- Display and body in the current reference slice: Plus Jakarta Sans, a rounded, friendly sans with enough weight to hold up at large sizes.
- Code and token labels in the current reference slice: DM Mono, a clear monospace face.
- These are current implementation choices for the proposed reference site, not stable typography requirements for Jellyism components.
- Use expressive type for short headings; keep long documentation text conventional and readable.

## Interaction grammar

| State | Expected response |
| --- | --- |
| Rest | Stable material; no ambient wobble by default |
| Hover | Small lift or material shift where hover exists |
| Focus-visible | Persistent, high-contrast ring with adequate offset |
| Press | Surface compresses and widens while the input is down |
| Held | Pressed shape remains while the pointer or touch is held |
| Release | Surface returns with a small, controlled overshoot |
| Drag | Deformation follows input only for a component where dragging is meaningful |
| Disabled | Clearly disabled; no playful response that suggests activation |
| Reduced motion | No squash animation; use an immediate state change, outline, or color cue |

Exact spring timings and deformation values remain experimental until the playground is reviewed across pointer, keyboard, and touch input.

## Initial code direction

Start with native HTML and CSS so the material behavior is easy to inspect and reuse. A button should keep native semantics and a stable label. Prefer transform-only movement for the simplest press response. More advanced soft-body simulations can be documented as an optional technique, not a requirement for calling a component Jelly.

## Open questions for design review

- Should Jellyism's canonical surface be glossy candy gel, translucent gel, or support both as named material variants?
- Should the standard define a light theme in v1, or establish the dark grape reference first?
- What is the minimum interaction requirement for a component to be called Jelly?
- Which tokens are universal and which belong only to the reference site's art direction?
- What license should cover the spec, site code, and example assets?
