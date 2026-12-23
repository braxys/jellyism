# Changelog

All notable changes to the Jellyism reference site and its documents.

## 0.1.0 — 2026-12-23

**Proposed reference; not a stable standard.**

### Added

- Interactive playground (section 05) with a live button and card preview, material controls, motion presets, reduced-motion preview, and copyable CSS variables, HTML, self-contained CSS, and JSON output.
- Canonical v0.1 specimens for button, card, input, switch/checkbox, tabs, and dialog.
- Shared component stylesheet `src/jelly.css` imported by the site and quoted by the component recipes; the playground generator emits a self-contained mirror of the button layer with resolved values.
- Full-page Jelly art direction: hero blob cluster, sticky glass header with pill navigation, glossy panel treatment, gradient section dividers, and subtle scroll reveals.
- Status strip and feedback/contribution section on the page, plus `CONTRIBUTING.md`.
- Maturity label vocabulary (Proposed, Canonical, Experimental, Stable) in `docs/DECISIONS.md` (D-007) and `design/FOUNDATION.md`.
- Button activation behavior: native click on keyboard and pointer, live status message, and a short activation pulse.
- Disabled state rules for canonical controls.
- `npm test` with Node's built-in test runner for playground logic and button feedback strings.

### Changed

- D-004 (calm frame, playful specimens) is superseded for 0.1 by D-008 (full-page Jelly art direction with calm reading and code).
- D-009 records that the site and recipes share the canonical stylesheet; the playground emits a self-contained mirror of the button layer.
- D-010 records issues-only contribution until a license is chosen.
- Section numbering: playground is 05, card 06, input 07, switch 08, tabs 09, dialog 10, feedback 11.
- The hero specimen anchor is now `#hero-specimen`; `#playground` points to the playground section.

### Still open

- Full contrast audit and light theme.
- Screen-reader, touch, forced-colors, and cross-browser validation.
- State matrices, a 0.2 specification freeze, and license selection.
