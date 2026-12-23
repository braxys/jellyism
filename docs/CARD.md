# Card and interactive tile specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the card specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

The specimen shows how a card can suggest a soft surface while carrying more reading content than a button. The whole tile is one native link with one destination. It is appropriate for a short preview, feature, or navigation tile. It is not a general rule that every card should deform.

Use a calm card with separate controls when a card has multiple independent actions, long text, dense data, or form fields. Do not nest a button or another link inside this interactive tile.

## Anatomy

- `.jelly-card-demo`: native `a` element and complete hit area. Its destination is real navigation.
- `.jelly-card-surface`: decorative layer containing fill, rim, depth, gloss, and optional decoration. Only this layer moves.
- `.jelly-card-content`: untransformed content layer that contains the metadata, heading, description, and destination label.
- `.card-demo-link`: visible destination cue. Do not use a vague label without surrounding context.

The current demo has a minimum height of 330px and grows vertically on narrow screens. The inner surface is clipped to the card silhouette, while the focus ring belongs to the native link and remains outside the material layers.

## State and input contract

| State | Current behavior |
| --- | --- |
| Rest | Stable surface with no ambient movement |
| Hover | Decorative surface lifts by 4px; content stays in place |
| Focus-visible | Global cyan focus ring surrounds the native link |
| Press / hold | Decorative surface scales to 1.012 × 0.985 while a pointer is held |
| Release | Surface returns; the link follows its destination normally |
| Pointer cancellation / lost capture / blur | Clears the held state |
| Reduced motion | No lift or squash transition; focus and border cues remain |
| Disabled | Not represented by a link; use a disabled control pattern when the destination is unavailable |

Pointer and touch use pointer capture. Keyboard users Tab to the link; Enter activates the link on keydown, so the pressed state is visible only for that instant and there is no held state before activation. Space is not treated as activation because native links do not activate with Space. The destination must remain understandable without hover.

## Responsive behavior

The demo uses a two-column layout for the tile and its interaction contract on wide screens. Below the responsive breakpoint, the contract moves below the tile. The card content remains inside a single vertical flow, and the label is not hidden behind hover-only behavior.

Allow the tile to become taller when text wraps or the user increases text size. Avoid fixed heights in production cards when content length is unknown. Keep enough surrounding space for the surface, focus ring, and any shadow; the surface transform must not push or overlap neighboring layout.

## Accessibility and reduced motion

Use a native link when the tile navigates. Give the tile a meaningful accessible name from its visible heading and ensure the destination label is clear in context. Keep text and essential icons in the untransformed content layer. A visible focus ring must remain distinct from the decorative rim.

The current JavaScript adds a held class for pointer input and briefly on Enter keydown, before the browser follows the link. CSS honors `prefers-reduced-motion: reduce`, and the page preview class removes hover, squash, and transition movement while leaving an immediate border/focus cue. The system preference takes priority over the manual preview control.

## Vanilla recipe

```html
<a class="jelly-card-demo" href="/your-destination">
  <span class="jelly-card-surface" aria-hidden="true">
    <span class="jelly-card-gloss"></span>
  </span>
  <span class="jelly-card-content">
    <span class="card-demo-title">A clear destination</span>
    <span class="card-demo-copy">A short explanation.</span>
    <span class="card-demo-link">Read more <span aria-hidden="true">↗</span></span>
  </span>
</a>
```

The page demo adds the pointer and Enter handlers from [main.js](../src/main.js). Copy the relevant `.jelly-card-*` styles from [jelly.css](../src/jelly.css) (page layout stays in [styles.css](../src/styles.css)), and replace the destination, copy, and visual tokens. The recipe is framework-independent and has no additional dependency. The playground's card preview reuses the `.jelly-card-*` classes with its own CSS-variable overrides rather than importing a separate layer.

## Anti-patterns

- Do not make a whole card clickable while also placing nested buttons or links inside it.
- Do not make the card's meaning appear only on hover.
- Do not transform the text layer together with the surface.
- Do not use deformation to compensate for unclear hierarchy or excessive content.
- Do not label a card disabled by simply reducing opacity while leaving a live link.

## Review status

Implemented: native link semantics, visible focus treatment, pointer/touch response, brief Enter-key held state, stable content layer, responsive stacking, and reduced-motion mapping.

Not yet validated: contrast for every surface/state pairing, screen-reader announcements in target browsers, forced colors, text zoom, long or translated content, physical touch devices, and browser compatibility. The demo values are draft; the card is canonical for v0.1, not stable.
