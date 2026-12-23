# Dialog and drawer specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the dialog specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

Use a dialog for a short, focused interruption that needs the user's attention before returning to the page. Keep its title, context, and actions concise. Use normal page content when an overlay is not necessary; use a drawer when preserving the underlying context is more important. The drawer variant is not implemented in this slice.

Do not stack dialogs, use an overlay for ordinary documentation, or hide a complex workflow inside a small modal surface.

## Anatomy and behavior

- Trigger: native button with a clear action label.
- Native `dialog`: opened with `showModal()` and named with `aria-labelledby`.
- Dialog surface: visual material layer containing the content and actions.
- Close action: visible native button inside the dialog.
- Backdrop: separates the interruption from the page and is not the only close path.

The native dialog provides Escape handling and modal behavior. The demo also closes when the backdrop is clicked and provides both Close and Continue buttons. The browser manages focus entry and return for supported native dialog implementations; verify this in target browsers before treating the pattern as stable.

## Motion and reduced motion

The current dialog opens without a custom entrance animation. This keeps the initial specimen predictable while focus and backdrop behavior are reviewed. If a future version adds a surface transition, it must not delay focus or the ability to close.

Reduced motion remains compatible because the dialog has no required movement. Backdrop blur is decorative and should be removed or reduced in forced-colors or performance-sensitive contexts when the visual system is validated.

## Accessibility and responsive behavior

Give the dialog a concise accessible name and keep the purpose visible. Keep a visible close button inside. Ensure actions have clear labels and that the dialog fits narrow screens with comfortable padding. Do not rely on clicking outside as the only dismissal path.

The current surface uses `width: min(calc(100% - 32px), 520px)` and grows with content. Long content, validation errors, scroll locking, nested focusable content, and browser-specific focus return still need dedicated review.

## Vanilla recipe

```html
<button id="open-dialog" type="button">Open dialog</button>
<dialog id="jelly-dialog" aria-labelledby="dialog-title">
  <h2 id="dialog-title">A focused choice</h2>
  <p>Short supporting context.</p>
  <button id="close-dialog" type="button">Close</button>
</dialog>
<script>
  openDialog.addEventListener('click', () => jellyDialog.showModal())
  closeDialog.addEventListener('click', () => jellyDialog.close())
</script>
```

The page uses the same native API in [main.js](../src/main.js) and the `.jelly-dialog` styles in [jelly.css](../src/jelly.css). Add a feature fallback or a supported browser policy before shipping to environments without native dialog support.

## Anti-patterns and review status

- Do not use a dialog for content that belongs in the normal page flow.
- Do not remove Escape or the visible close action.
- Do not make backdrop clicking the only dismissal path.
- Do not let a dialog hide its purpose behind decorative motion.

Implemented: native dialog semantics, clear trigger, visible close paths, Escape support from the platform, responsive width, backdrop, and no-motion entrance behavior.

Not yet validated: focus return across target browsers, screen-reader announcements, scroll locking, long content, forced colors, contrast, and physical touch devices. The specimen is canonical for v0.1, not stable.
