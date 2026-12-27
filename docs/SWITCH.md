# Switch and checkbox specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the switch and checkbox specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

Use a switch for an immediate on/off setting. Use a checkbox when selecting an option in a form or when several options can be selected. Both examples keep one native checkbox as the source of state and use the Jelly surface as a visual aid.

Do not use a switch for navigation, a one-time action, or a choice that needs a separate confirmation. Do not replace a checkbox with a visually similar button without preserving its semantics.

## Anatomy and state

- Native `input[type="checkbox"]`: owns checked, unchecked, disabled, and keyboard behavior.
- Track and thumb: decorative switch state; the label must communicate the meaning.
- Checkbox box and checkmark: a second visual cue for selected state.
- Visible label and supporting text: remain stable and explain what changes.

| State | Expected behavior |
| --- | --- |
| Unchecked | Track, thumb, or box visibly communicates off |
| Checked | Color, position, and checkmark communicate on together |
| Focus-visible | A high-contrast ring surrounds the native control's visual proxy |
| Press | An optional short settle may move the thumb; content and layout stay still |
| Disabled | Native disabled semantics; proxy reduced to half opacity with not-allowed cursor |
| Reduced motion | Immediate color/position change with no transition |

The entire labeled row can be a comfortable touch target, but there must be one native checkbox in the accessibility tree. Do not add `role="switch"` to a checkbox unless the semantics, form behavior, and announcements have been deliberately reviewed; this slice uses native checkbox semantics.

## Accessibility and responsive behavior

Provide a visible label and supporting text where the setting needs explanation. Keep the checked state understandable without color alone. Preserve keyboard focus and make the proxy focus ring distinct from the material rim. Respect forced colors and system reduced motion when the palette is later validated.

The row wraps naturally on narrow screens. Keep the control and its label together, and avoid hiding the description behind hover. The demo uses a 48px by 28px visual switch and a 24px checkbox box; the full labeled row supplies the comfortable touch area.

## Vanilla recipe

```html
<label class="jelly-switch-row" for="feedback">
  <span>
    <strong>Enable tactile feedback</strong>
    <small>Allow the surface to respond.</small>
  </span>
  <input id="feedback" type="checkbox" />
  <span class="jelly-switch" aria-hidden="true"><span></span></span>
</label>
```

Copy the relevant `.jelly-switch-*` styles from [jelly.css](../src/jelly.css). Keep the native input and label association when adapting the visual treatment.

## Anti-patterns and review status

- Do not use motion as the only checked-state cue.
- Do not hide a label inside the visual switch.
- Do not use a switch for a submit or navigation action.
- Do not leave a disabled control visually playful or apparently actionable.

Implemented: native checkbox semantics, visible labels, keyboard and touch operation, focus treatment, checked/unchecked cues, and reduced-motion mapping.

Not yet validated: contrast, forced colors, screen-reader announcements across browsers, disabled styling in product contexts, and physical touch devices. The specimen is canonical for v0.1, not stable.
