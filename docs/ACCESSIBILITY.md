# Accessibility and performance review

**Status: Proposed review plan · v0.1.** This document records what the current reference slice implements and what still needs validation. It does not claim conformance or a fully approved palette.

## Requirements

Every Jelly specimen should document and support:

- A native semantic element where one exists.
- A visible label and a clear accessible name.
- Keyboard access with a visible focus state.
- A comfortable touch target and a usable narrow-screen layout.
- Text and essential icons that remain stable while a decorative surface changes.
- A reduced-motion path that respects `prefers-reduced-motion: reduce`.
- Contrast checked for text, focus, selected, disabled, error, and decorative state pairings.
- Forced-colors behavior reviewed before a palette or component is called stable.
- Performance appropriate for ordinary devices, with layout shifts avoided during feedback.

## Current implementation map

| Specimen | Native semantics | Keyboard path | Reduced motion | Current status |
| --- | --- | --- | --- | --- |
| Button | `button` | Tab, Space, Enter | System preference and preview remove squash | Canonical · v0.1 |
| Card | `a` | Tab, Enter | System preference and preview remove lift/squash | Canonical · v0.1 |
| Input / textarea | `input`, `textarea`, `label` | Native editing | System preference and preview remove field transitions | Canonical · v0.1 |
| Switch / checkbox | Native checkbox | Tab, Space | System preference and preview remove thumb/check transitions | Canonical · v0.1 |
| Tabs | Buttons with tab roles and panels | Tab, arrows, Home, End | Selection is immediate | Canonical · v0.1 |
| Dialog | Native `dialog` and buttons | Tab, Escape, native dialog behavior | No required entrance motion | Canonical · v0.1 |
| Playground | Native inputs, select, checkbox, buttons, tabs | Native controls; arrow keys in output tabs | Preview removes squash, shows outline; system preference disables the preview toggle | Live reference (not one of the six specimens) |

The current page uses a shared cyan focus treatment and draft grape palette. These are implementation choices for the reference slice, not approved universal values.

## Measured draft snapshot

The following solid-color pairs were calculated from the current token values using relative luminance. They are a narrow snapshot, not a complete audit; gradients, alpha overlays, shadows, focus thickness, and large-text context still need review.

| Foreground | Background | Ratio | Snapshot |
| --- | --- | ---: | --- |
| `#FFF6FF` | `#170F2E` | 17.37:1 | Strong pair for text review |
| `#CBBDEE` | `#170F2E` | 10.53:1 | Strong pair for text review |
| `#3EE0FF` | `#170F2E` | 11.63:1 | Strong pair for link/focus review |
| `#B4F03C` | `#170F2E` | 13.52:1 | Strong pair for accent review |
| `#FFF6FF` | `#2A1D52` | 14.24:1 | Strong pair for panel text review |
| `#CBBDEE` | `#21163F` | 9.63:1 | Strong pair for supporting text review |
| `#170F2E` | `#FF4FA8` | 6.06:1 | Replacement pair for pink panel text |
| `#9B7BFF` | `#170F2E` | 5.83:1 | New grape accent token on page canvas |
| `#9B7BFF` | `#2A1D52` | 4.78:1 | Grape accent on raised panel surface |

An earlier white on pink heading pair measured 2.87:1 and was replaced with deep grape text in the closing panel. These numbers do not approve the draft palette as a whole; every actual rendered pairing still needs context-specific review.

## Art direction and playground snapshot

The 0.1 art-direction pass added the hero blob cluster, sticky header, status strip, contribution cards, playground, and closing-panel gloss. The pairs below were measured with the same relative-luminance formula. Alpha overlays are composited over the nearest opaque surface first, so the table records the effective rendered color.

| Foreground | Background | Ratio | Snapshot |
| --- | --- | ---: | --- |
| `#FFF6FF` | `#21163F` | 15.89:1 | Ink on quiet panel (status strip, contribute cards, playground controls) |
| `#B4F03C` | `#21163F` | 12.36:1 | Lime value text on quiet panel (playground range outputs) |
| `#FFF6FF` | `#100A23` | 18.24:1 | Ink on deep code block (playground output, recipe code) |
| `#3EE0FF` | `#100A23` | 12.22:1 | Cyan copy button label on deep code block |
| `#FFF6FF` | `#331B47` | 14.32:1 | Warning text on pink-tinted warning panel composite (`rgba(255,79,168,0.08)` over `#21163F`) |
| `#FF4FA8` | `#331B47` | 5.00:1 | Warning marker on the same warning panel composite |
| `#CBBDEE` | `#1B1235` | 10.18:1 | Unselected tab label on tab-list composite (`rgba(16,10,35,0.35)` over `#21163F`) |
| `#FFF6FF` | `#1B1235` | 16.78:1 | Tab hover label on the same tab-list composite |
| `#B4F03C` | `#2D2D36` | 10.04:1 | Selected tab label on lime-tinted composite (`rgba(180,240,60,0.12)` over `#1B1235`) |
| `#B4F03C` | `#2A2A30` | 10.51:1 | Nav pill hover/focus label on pill composite (`rgba(180,240,60,0.12)` over `#170F2E`) |
| `#CBBDEE` | `#413954` | 6.22:1 | Nav text on the translucent header over the lightest page content (`rgba(23,15,46,0.82)` over `#FFF6FF`) |
| `#B4F03C` | `#4F4F51` | 6.02:1 | Nav pill hover label on the same header composite |
| `#100A23` | `#FF4FA8` | 6.36:1 | Closing panel body text on pink |
| `#341437` | `#FF4FA8` | 5.33:1 | Closing panel kicker composite (`rgba(16,10,35,0.85)` over `#FF4FA8`) |
| `#FFF6FF` | `#383E31` | 10.45:1 | Ink over the brightest lime hero blob peak (blob opacity `0.42` over `#170F2E`) |
| `#CBBDEE` | `#383E31` | 6.34:1 | Muted hero copy over the same lime blob peak |
| `#B4F03C` | `#383E31` | 8.14:1 | Lime eyebrow over the same lime blob peak |
| `#FF4FA8` | `#383E31` | 3.65:1 | Pink display heading over the lime blob peak — large text only (h1 is 49.6px+ at every breakpoint) |
| `#8AF4AD` | `#21163F` | 12.49:1 | Status chip label on quiet panel (hero specimen) |
| `#8AF4AD` | `#2A1D52` | 11.19:1 | Status chip label on raised surface |
| `#8AF4AD` | `#170F2E` | 13.66:1 | Status chip label on page canvas |
| `#FF4FA8` | `#21163F` | 5.54:1 | Accent focus outline on the playground stage |
| `#3EE0FF` | `#1F153D` | 10.80:1 | Field focus outline over the input panel composite (`rgba(42,29,82,0.42)` over `#170F2E`) |
| `#3EE0FF` | `#21163F` | 10.64:1 | Cyan focus outline on quiet panel surfaces |
| `#100A23` | `#CCF57A` | 15.52:1 | Default playground label on the light gradient stop |
| `#100A23` | `#82AD2B` | 7.31:1 | Default playground label on the dark gradient stop |
| `#FFF6FF` | `#8479A9` | 3.76:1 | Rim fill (`#4A3A80`) with its chosen light label on the light gradient stop — fails 4.5:1; playground warns |
| `#FFF6FF` | `#352A5C` | 12.14:1 | Rim fill (`#4A3A80`) with its chosen light label on the dark gradient stop |
| `#100A23` | `#FF87C4` | 8.73:1 | Pink fill (`#FF4FA8`) with its chosen dark label on the light gradient stop |
| `#100A23` | `#B83979` | 3.58:1 | Pink fill (`#FF4FA8`) with its chosen dark label on the dark gradient stop — fails 4.5:1; playground warns |

The playground gradient stops are computed as `mix(fill, #fff, 0.32)` and `mix(fill, #000, 0.28)`; the flat-fill label still uses the higher-contrast of `#100A23` and `#FFF6FF` against the fill, and the low-contrast warning fires when any stop falls below 4.5:1 for that label. That rule is conservative: across sampled fills it never warned when the other label would have passed every stop.

The header composites use `#FFF6FF` as the worst-case content behind the translucent header; the brightest page surfaces behind it are lime and pink panels. Blob peaks assume the blob is at full opacity and the radial gradient center sits behind the text; real overlap varies with viewport width and scroll position.

## Validation matrix

The following checks remain open before any specimen can become stable:

1. **Contrast:** calculate ratios for normal and large text, focus indicators, links, selected states, disabled states, error states, and text over gradient surfaces. Record the exact pair and result.
2. **Keyboard:** navigate from the page header through every control; verify focus order, focus visibility, activation, cancellation, tab selection, and dialog focus return.
3. **Screen readers:** test names, descriptions, live regions, tab/panel relationships, checkbox state, dialog announcement, and validation messaging in target browser/screen-reader pairs.
4. **Touch and pointer:** verify target size, pointer capture cancellation, text selection, scrolling, and accidental activation on physical devices.
5. **Zoom and content:** review 200% zoom, text-only zoom where available, long labels, translated strings, and user-entered content.
6. **Forced colors:** verify that focus, selected, disabled, error, and dialog separation remain understandable without relying on draft color values.
7. **Performance:** inspect interaction responsiveness, paint cost from shadows/backdrop blur, layout stability, and behavior on ordinary devices.

## Current limits

`npm run build` checks that Vite can produce the site; it does not validate accessibility, contrast, or interaction behavior. The copy buttons use the Clipboard API when available and a small `execCommand('copy')` fallback otherwise; a failed copy reports "Copy failed" instead of claiming success. The native dialog path still needs a supported-browser policy or fallback before production use.

Do not label a component **stable** or a token accessible until the checks above have evidence recorded in a future review note. **Canonical** means this repository's reference implementation; it does not claim validation.
