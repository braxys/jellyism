# Jellyism roadmap

## Current — 0.1 proposed reference

Jellyism 0.1 is a proposed reference slice, not a stable standard. It includes:

- Full-page Jelly art direction: hero blob cluster, sticky glass header with pill navigation, glossy panel treatment, gradient section dividers, and subtle scroll reveals.
- Six canonical v0.1 specimens: button, card, input, switch/checkbox, tabs, and dialog. "Canonical" means this repository's reference implementation; validation is still open.
- A real code-generating playground: live button and card preview, material controls, motion presets, reduced-motion preview, and copyable CSS variables, HTML, self-contained CSS, and JSON.
- A shared component layer in `src/jelly.css` imported by the site and quoted by the component recipes; the playground emits a self-contained mirror of the button layer.
- Honest status and contribution docs: status strip, feedback section, `CONTRIBUTING.md`, and `docs/CHANGELOG.md`.

The Definition and Principles sections present neighboring-style distinctions as working project language, not historical classifications. Material anatomy and motion grammar guidance remain proposed; tokens and timings are draft. Recipe code blocks and draft token values have copy controls. The accessibility and performance review plan is recorded in [ACCESSIBILITY.md](ACCESSIBILITY.md); measured validation remains pending. **Stable** stays reserved for components that pass that review gate.

- [x] Choose the working project name: Jellyism.
- [x] Draft the design foundation and site architecture.
- [x] Define initial MVP boundaries.
- [ ] Decide license and public-facing language.
- [ ] Review name, domain, and repository availability before public launch.

## 0.1 — Proposed reference

- [x] Publish a concise definition and principles on the home page.
- [x] Build the first documentation shell and anchor navigation.
- [x] Create canonical button, card, input, switch, tabs, and dialog specimens.
- [x] Build the interactive motion/material playground.
- [x] Add copyable vanilla CSS/HTML and draft tokens.
- [x] Document keyboard, focus, contrast, reduced motion, touch, and performance for each specimen.
- [x] Mark the spec as proposed and invite feedback.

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
