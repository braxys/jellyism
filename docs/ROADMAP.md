# Jellyism roadmap

## Current — First reference slice

The Vite home-page slice and experimental button are implemented. The button now has anatomy, state, input, reduced-motion, and recipe notes in [BUTTON.md](BUTTON.md) and on the home page. Contrast, browser/device validation, and the remaining component catalogue are still pending; the specimen is not canonical.

The home page now includes expanded Definition and Principles sections. Neighboring-style distinctions are presented as working project language, not historical classifications.

Material anatomy and motion grammar guidance are now on the home page. Their tokens, timings, and interaction values remain proposed or experimental; validation is still pending.

The first experimental card / interactive tile is now documented on the home page and in [CARD.md](CARD.md). It uses a native link, stable content, and a decorative surface that responds to pointer and keyboard input.

The first experimental input / textarea is now documented on the home page and in [INPUT.md](INPUT.md). It keeps native editing behavior and responds through focus styling rather than deforming the entered content.

Experimental switch/checkbox, tabs, and dialog specimens are now present on the home page with native semantics and implementation notes. None of the component examples is canonical yet.

Recipe code blocks and draft token values now have copy controls. The accessibility and performance review plan is recorded in [ACCESSIBILITY.md](ACCESSIBILITY.md); measured validation remains pending.

- [x] Choose the working project name: Jellyism.
- [x] Draft the design foundation and site architecture.
- [x] Define initial MVP boundaries.
- [ ] Decide license and public-facing language.
- [ ] Review name, domain, and repository availability before public launch.

## 0.1 — Proposed reference

- [x] Publish a concise definition and principles on the home page.
- [x] Build the first documentation shell and anchor navigation.
- [ ] Create canonical button, card, input, switch, tabs, and dialog specimens. Current examples remain experimental.
- [x] Build the first interactive motion/material playground (initial demo).
- [x] Add copyable vanilla CSS/HTML and draft tokens.
- [x] Document keyboard, focus, contrast, reduced motion, touch, and performance for each specimen.
- [ ] Mark the spec as proposed and invite feedback.

## 0.2 — Refine the grammar

- [ ] Use feedback to refine visual and motion rules.
- [ ] Add component state matrices and examples for real interface contexts.
- [ ] Add measured contrast results and test notes for approved color pairs.
- [ ] Add a light theme if it can preserve the material identity and accessibility.
- [ ] Add decision records and release notes for changes.

## 1.0 — Stable reference

- [ ] Freeze the core definition, principles, token roles, and motion states.
- [ ] Publish stable component guidance and compatibility notes.
- [ ] Confirm licensing for spec, code, fonts, and artwork.
- [ ] Publish contribution and maintenance policy.
- [ ] Version the stable specification and define how future breaking changes are handled.

## Release gate

Do not label a rule stable until its purpose, state behavior, accessibility behavior, implementation example, and known limitations are documented. Do not describe Jellyism as an ecosystem-wide standard; describe it as this project's open reference unless other maintainers explicitly adopt it.
