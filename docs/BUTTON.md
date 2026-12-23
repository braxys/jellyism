# Button specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the button specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

The specimen demonstrates press, hold, release, and activation feedback. Activation reports a status message in a live region and performs no product action. Use the pattern sparingly for short labels with space around the surface; avoid dense forms and high-frequency actions until reviewed in those contexts.

## Anatomy

- `.jelly-button`: native `button` with `type="button"`, stable hit area, and focus ring.
- `.jelly-surface`: decorative layer containing the fill, rim, underside, and shadows. Its transform changes without changing layout.
- `.jelly-highlight`: top highlight inside the decorative surface.
- `.jelly-label`: separate, untransformed content layer.
- `#demo-status`: polite live region describing feedback, referenced by the button.

The current hit area is 206px wide with a 122px minimum height. Reserve additional space for deformation and focus. Long labels, text zoom, and translated labels still need review.

## State and input contract

| State | Current behavior |
| --- | --- |
| Rest / hover | Stable surface; no separate hover animation on this specimen |
| Focus-visible | Cyan outline around the native button (page global `:focus-visible`) |
| Press | Surface widens and compresses over 90ms (the playground varies duration by preset) |
| Hold | Pressed shape remains while input is held |
| Release | 470ms transition with a small overshoot |
| Pointer cancellation / lost capture / blur | Clears the pressed state |
| Reduced motion | No squash; immediate outline and depth feedback |
| Disabled | Native `disabled` attribute; reduced opacity, no squash, not-allowed cursor |
| Activation | Native `click` fires on release for pointer and Space, and on keydown for Enter; status announces `Activated. This specimen has no product action.` |

Mouse, pen, and touch use pointer events with pointer capture. Keyboard users Tab to the button, hold Space or Enter, then release. Key handlers do not call `preventDefault()`, so the browser fires its native click exactly once. Because a native button activates on Enter keydown, the release status does not overwrite the activation message for Enter. The specimen is momentary, so it does not use `aria-pressed` toggle semantics.

The range input supports native keyboard controls and has a 44px-high interaction area with a 3px visual track. Intensity maps 0–100% to horizontal scale 1–1.14 and vertical scale 1–0.89. At 0%, depth feedback remains but there is no squash. Shared press and release timings live as `--jelly-press-duration` (90ms), `--jelly-release-duration` (470ms), and `--jelly-spring` in `src/jelly.css`; the playground overrides them per preset.

## Reduced motion

CSS honors `prefers-reduced-motion: reduce`. JavaScript mirrors the preference, listens for changes, checks and disables the preview control when the system requests reduced motion, and explains why. Users can enable the preview when the system has no reduced-motion preference.

If the system preference returns to normal, the preview remains checked but becomes editable. Users can then turn the preview off. The preview controls the specimen; the system media query also suppresses transitions and smooth scrolling elsewhere on the page.

## Inspect and copy the implementation

Run `npm install` and `npm run dev` from the repository root. Open the local URL printed by Vite and use **Read the specimen notes** under the demo to inspect the layer markup.

The implementation sources are the recipe's source of truth:

1. [HTML](../index.html): button layers, status, intensity control, and motion preview.
2. [CSS](../src/jelly.css): tokens, `.jelly-*` selectors, and reduced-motion overrides. The page's global `:focus-visible` outline and demo layout live in [styles.css](../src/styles.css).
3. [JavaScript](../src/main.js): intensity mapping, input handling, activation status, and system preference synchronization. Status strings live in [button-feedback.js](../src/button-feedback.js).

Copy the associated controls and status with the button when using the current JavaScript: its selectors expect the entire demo markup. The expandable HTML example on the home page illustrates anatomy only; it cannot run by itself. For generated, self-contained CSS, use the playground on the home page; its generator mirrors the component layer with literal values rather than importing `jelly.css`. License selection remains an open project decision; see [README](../README.md#license).

## Accessibility and performance review status

Implemented: native button/range/checkbox controls, visible focus styles, a stable label, pointer and keyboard handlers, cancellation handling, and system reduced-motion support.

Not yet validated: contrast across all text, focus, and state pairings; physical touch devices; screen-reader announcements; forced colors; browser compatibility; zoom and narrow-screen layout. Draft color tokens are not an approved palette.

Only the decorative surface scales, preserving layout and label geometry. Shadows also transition, so rendering is not transform-only. Performance on ordinary devices has not been profiled. Multi-input interruption and forced-colors behavior remain open before the button can be called stable.
