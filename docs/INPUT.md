# Input and textarea specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the input specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

The specimen applies a soft material treatment to text controls while preserving native editing behavior. Focus supplies the meaningful response: the field edge and depth change, while the value, caret, selection, and line wrapping stay stable.

Use the pattern for short text fields and moderate notes. Reduce decoration for dense forms, repeated entry, long documents, and high-frequency workflows. An input should never depend on deformation to explain an error or communicate a label.

## Anatomy

- The native `label` names the control and remains visible outside the field surface.
- `.jelly-field` provides the visual container and `:focus-within` state.
- `.field-surface` is decorative. It owns the rim and depth and never receives focus.
- The native `input` or `textarea` owns value, caret, selection, keyboard editing, and assistive technology behavior.
- Helper, validation, and character-count text is associated through `aria-describedby` where applicable.

Do not transform the input or textarea itself. This keeps text selection, caret placement, and scroll behavior predictable. The current demo uses a 52px single-line field and a 124px textarea minimum; production sizing should follow content, zoom, and target context.

## State and input contract

| State | Current behavior |
| --- | --- |
| Rest | Stable field with a visible label and helper text |
| Focus | Border, depth, a cyan focus-visible outline on the field surface, and a small optical lift |
| Typing | Native value, caret, selection, and line wrapping remain untransformed |
| Validation | Reserve message space; keep status text explicit and associated |
| Disabled | Native `disabled` semantics: reduced opacity, rim-only surface, no transition |
| Read-only | Keep the value readable and communicate the state separately from disabled |
| Reduced motion | Remove transitions; focus and validation cues remain immediate |

The controls use native keyboard and touch behavior. Do not replace the browser's editing model with a custom press handler. The demo's textarea has a `maxlength` of 240 and updates its visible count with a small input handler; the count is informational and does not replace validation feedback.

## Responsive behavior

The demo places fields and their contract side by side on wider screens and stacks them on narrow screens. Fields use fluid width and let the textarea grow vertically. Avoid fixed heights when content, translations, or text zoom can vary. Keep helper and validation text in the document flow and reserve space when layout stability matters.

## Accessibility and reduced motion

Use a visible label for every control. Connect helper and validation text with `aria-describedby`; use an appropriate `aria-invalid` and error message when validation fails. Keep focus indication distinct from the decorative rim and strong enough to remain visible against the page and field surface.

The system reduced-motion preference removes transitions, and the manual preview class does the same for the page demo. Focus remains visible without movement. Placeholder text, when used, is supplementary and must not replace a label.

## Vanilla recipe

```html
<label for="project-name">Project name</label>
<div class="jelly-field">
  <span class="field-surface" aria-hidden="true"></span>
  <input id="project-name" type="text" aria-describedby="project-name-help" />
</div>
<p id="project-name-help">A short name for your experiment.</p>
```

For a textarea, keep the same structure and replace the control with a native `textarea`. Copy the `.jelly-field` styles from [jelly.css](../src/jelly.css), then choose tokens that have been checked for the target text and state pairings. The recipe is framework-independent and has no additional dependency.

## Anti-patterns

- Do not hide the only label in a placeholder.
- Do not scale or squash the text control while users type.
- Do not use a focus animation as the only error or success indicator.
- Do not remove the native caret, selection, keyboard editing, or resize behavior without a documented reason.
- Do not make helper or validation text appear only on hover.
- Do not use a character count as a substitute for a useful limit explanation or validation message.

## Review status

Implemented: native input and textarea semantics, visible labels, helper associations, focus-within material response, stable editing content, a native character limit/count, responsive stacking, and reduced-motion mapping.

Not yet validated: contrast for all text and states, screen-reader announcements for future validation messages, forced colors, text zoom, long or translated labels, autofill styling, browser compatibility, and physical touch devices. Color tokens and field values are draft; the specimen is canonical for v0.1, not stable.
