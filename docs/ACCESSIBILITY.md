# Accessibility

Jellyism treats tactile motion as an enhancement layered on top of semantic, accessible HTML controls.

## Color Contrast

- Every flavor preset in `src/utils/flavorEngine.js` is automatically tested in `tests/flavor-engine.test.mjs` to ensure label text contrast meets WCAG AA (`>= 4.5:1`) against its primary fill.
- Light Cream and Dark Berry modes both pair high-contrast ink tones with their flavor-tinted milk canvas.
- The Flavor Customizer displays live contrast ratios and warns whenever a custom color drops below `4.5:1`.

## Keyboard Navigation

- Buttons, switches, checkboxes, inputs, textareas, and sliders wrap or use native HTML elements.
- `JellyTabs` implements `tablist`, `tab`, and `tabpanel` roles with `ArrowLeft`, `ArrowRight`, `Home`, and `End` roving focus.
- `JellyDialog` exposes `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, scroll lock, and `Escape` dismissal.
- `JellyTooltip` activates on both pointer hover and keyboard focus.
- `JellyAccordion` uses native buttons with `aria-expanded`.
- All controls preserve clear `:focus-visible` outlines.

## SVG Goo Filter Separation

`filter: url(#jelly-goo)` blurs alpha edges to create metaball bridges. It is **never** applied to text nodes. Visual shape layers carry `aria-hidden="true"`, while labels render on a separate crisp stacking layer above them.

## Motion & Reduced Motion

- Respects `prefers-reduced-motion: reduce` automatically and exposes a manual Reduced Motion toggle in the Flavor Customizer.
- When reduced motion is active, wobble hover, per-letter deformation, cursor tilt, shimmer sweeps, and bubble-pop particles are disabled. Pressed feedback falls back to a crisp high-contrast outline.
- Optional Web Audio sound effects default to **off** and are only triggered after explicit user opt-in.
