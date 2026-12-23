# Tabs and segmented control specimen

**Status: Canonical · v0.1.** This repository's reference implementation for the tabs specimen. Not yet validated as stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open.

## Purpose and limits

Use tabs for peer content at one hierarchy where only one panel is shown at a time. A segmented control changes a value or mode; it needs a separate recipe and should not be inferred from this content-tabs example.

Keep labels short and make the selected state clear without relying on motion. Do not hide critical information only inside a panel that users may not discover.

## Anatomy and keyboard contract

- `role="tablist"`: groups tabs and has an accessible label.
- `role="tab"`: native button with `aria-selected`, `aria-controls`, and roving `tabindex`.
- `role="tabpanel"`: associated content panel with `aria-labelledby`; it can receive focus for reading.

The demo supports click, Enter/Space through native buttons, and arrow-key navigation. Right/Down moves forward, Left/Up moves backward, Home selects the first tab, and End selects the last. Selection follows focus. The selected panel is shown with the `hidden` attribute.

## State and motion

| State | Expected behavior |
| --- | --- |
| Unselected | Label remains visible and available to select |
| Selected | Selection is communicated by border, color, and the visible panel |
| Focus-visible | High-contrast focus ring remains visible |
| Panel focus | Panel can receive focus without an unnecessary animation |
| Disabled | Native `disabled` on a tab; reduced opacity, not-allowed cursor |
| Reduced motion | Selection and panel changes are immediate |

Tabs should not bounce or squash enough to move the tablist. If a selected indicator animates, it must not delay content changes or be the only selected cue.

## Responsive behavior and accessibility

The demo allows horizontal scrolling for the tablist on narrow screens. Keep the accessible tab labels intact and avoid truncation that removes meaning. Every tab needs a corresponding panel and every panel needs a clear heading or context.

Use native buttons rather than links when tabs change content in place. If clicking should navigate to a URL and preserve history, use links and document a different pattern.

## Vanilla recipe

```html
<div role="tablist" aria-label="Content views">
  <button id="tab-one" role="tab" aria-selected="true"
    aria-controls="panel-one" tabindex="0">One</button>
</div>
<div id="panel-one" role="tabpanel" aria-labelledby="tab-one" tabindex="0">
  Content
</div>
```

The home-page handler in [main.js](../src/main.js) implements the roving tabindex and keyboard contract. The `.jelly-tab-*` styles live in [jelly.css](../src/jelly.css); the playground output tabs reuse the same layer.

## Anti-patterns and review status

- Do not use tabs for unrelated destinations or long sequential tasks.
- Do not make hover the only selected or interactive cue.
- Do not leave inactive panels in the accessibility tree when they are hidden.
- Do not move focus unexpectedly when selection changes.

Implemented: native buttons, tab and panel relationships, click and keyboard selection, roving tabindex, hidden inactive panels, responsive tablist, and reduced-motion-compatible styling.

Not yet validated: screen-reader behavior in target browsers, long labels, URL/history integration, forced colors, contrast, and touch devices. The specimen is canonical for v0.1, not stable.
