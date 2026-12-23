# Jellyism 0.1 — playful Jelly reference design

**Date:** 2026-12-23
**Status:** Proposed — awaiting owner approval
**Scope:** Complete the 0.1 "Proposed reference" release of the Jellyism site: a fun, unmistakably Jelly art direction across the whole page, six canonical component specimens, a real playground with code output, and the supporting docs/status/feedback surface. Light theme, measured contrast audit, state matrices, and 1.0 freeze stay in 0.2+.

## Intent and why

Jellyism is an open design reference for interfaces that feel soft and elastic: a surface looks like jelly, then responds to input with controlled squash and spring-back. The site both demonstrates the language and documents it.

The owner's request for this round: finish the project with a design that is **fun and has a Jelly element**. That is read as permission to supersede D-004's "calm frame, playful specimens only" rule: the whole page should feel jelly — organic blobs, gloss, candy color, springy motion — while long-form reading, navigation, and code stay calm and legible. We will update D-004 in the decision log to record this.

Success for 0.1:
- A first-time visitor immediately sees and feels Jellyism, and can describe it after reading the definition.
- All six components are canonical: consistent material grammar, state contracts, keyboard + reduced-motion paths, and copyable recipes.
- The playground actually changes fill, rim, radius, highlight, depth, squash, and motion preset, and outputs CSS variables, HTML, CSS, and JSON.
- Proposed/experimental status is transparent; a feedback/contribution path exists.

## Goals

- Elevate the art direction to fun, tactile, candy-gel Jelly across the whole site without sacrificing readability or accessibility.
- Promote button, card, input, switch, tabs, and dialog specimens from experimental to canonical v0.1, with consistent behavior and docs.
- Build a real interactive playground that produces usable framework-independent output.
- Add clear status, feedback/contribution, and changelog surfaces.
- Keep the project honest: proposed standard, no false claims of contrast compliance or ecosystem adoption.

## Non-goals

- Light theme, measured contrast audit for every pair, full component state matrices, framework adapters, Figma/token export beyond JSON, community showcase, translations, historical timeline (0.2+).
- Backend, analytics, accounts, CMS, or build changes beyond what Vite already provides.
- Changing the core definition, the seven principles, or the six-component set.
- License selection (remains an open project decision, but the site will state it plainly).

## Anti-goals

- Turning the documentation into a noisy toy: idle wobble everywhere, unreadable copy over gradients, or motion without input.
- Breaking native semantics, keyboard paths, or reduced-motion behavior for visual effect.
- Claiming "accessible", "stable", or "standard" where validation is still pending.
- Adding a framework or dependency that makes the vanilla recipes harder to copy.

## Constraints

- Existing stack: Vite 6, vanilla HTML/CSS/JS, no runtime dependencies. Keep it that way.
- Existing draft palette, fonts (Plus Jakarta Sans, DM Mono), and copy voice remain the base; colors may be tuned only if measured ratios are re-recorded.
- Must work on narrow screens and touch; respect `prefers-reduced-motion` and the existing manual preview.
- All interactive specimens keep native elements and the existing accessibility contract in `docs/ACCESSIBILITY.md`.
- The repository is public at `github.com/braxys/jellyism`; links to docs use that base.

## Maturity labels (resolves the repo's conflicting "canonical" usage)

The repo currently uses "canonical" in two senses: `SITE-PLAN.md` means the reference implementation, while `ACCESSIBILITY.md` forbids calling a component canonical before validation. For 0.1 we define four distinct labels and use them consistently on the site, in component docs, and in `DECISIONS.md`:

- **Proposed** — the specification as a whole is a proposal, not an adopted standard.
- **Canonical** — this repository's reference implementation for a component: the source of truth for v0.1 markup, styles, and state contract. Canonical does *not* claim accessibility validation.
- **Experimental** — exploratory work not yet part of the reference implementation.
- **Stable** — validated against the release gate in `ACCESSIBILITY.md`; reserved for a later release.

`ACCESSIBILITY.md` and `DECISIONS.md` are amended to say "stable" (not "canonical") is gated on validation evidence. Every canonical component doc states what is implemented and what is still unvalidated.

## Approaches considered

1. **Full-page Jelly art direction + canonical specimens + real playground + status/feedback (chosen).**
   Re-skin the page shell with jelly material cues (blobby hero shapes, glossy panels, candy accents, springy press feedback, jelly nav pills), keep documentation typography calm, promote all six specimens, build the playground, and add status/feedback/changelog. Delivers the owner's "fun and jelly" request while completing 0.1.
   Trade-off: biggest visual change; needs care so long copy stays readable.

2. **Specimens-only polish.** Leave the page frame mostly as-is and only make specimens and playground jelly.
   Smaller risk, but fails the owner's request that the design feel fun and jelly, and leaves the 0.1 gaps (playground, canonical status, feedback path) unresolved.

3. **Jump to 1.0.** Add light theme, full contrast audit, state matrices, contribution policy, license decision, freeze.
   Owner explicitly chose the 0.1 scope; 1.0 is too large for this round and depends on validation we cannot perform fully here.

**Decision:** Approach 1, chosen by the owner on 2026-12-23.

## Design

### 1. Art direction — "candy gel, calm docs"

The page becomes unmistakably jelly while reading stays easy.

- **Hero:** large organic jelly blob cluster behind/around the headline (CSS-only, layered radial gradients, blurred candy shapes, soft grain-free gloss), a squishy wordmark dot, and a bigger, juicier live button specimen. Blobs drift only if reduced motion is off, and only very slowly; no ambient wobble on controls.
- **Navigation:** jelly pill links with a glossy hover/press response; sticky header with a subtle translucent grape surface and blur.
- **Panels and cards:** soft inflated look — larger radii, top gloss, rim, underside depth, gentle hover lift on interactive cards only. Documentation cards stay low-motion.
- **Section framing:** candy accent strips/dividers, blob markers in eyebrows, a fun numbered index treatment, and alternating surface tones so sections feel like layered jelly slabs.
- **Motion:** springy but controlled — press squash + overshoot release on interactive specimens; page-level reveals are subtle and disabled under reduced motion. No infinite idle animation on controls.
- **Typography:** keep Plus Jakarta Sans + DM Mono; headings may get a slightly rounder/heavier display treatment. Body copy keeps high contrast on solid surfaces, not on busy gradients.
- **Playground/hero color:** use lime, pink, cyan, and a new grape-punch accent sparingly; keep text on solid fills.

Accessibility guardrails: all decorative blobs are `aria-hidden` and pointer-events none; text never sits on a gradient without a solid backing; contrast of any changed pair is recalculated and recorded in `docs/ACCESSIBILITY.md`; reduced motion removes drift/lift/squash and leaves immediate state cues.

### 2. Canonical specimens (six)

Promote button, card, input, switch, tabs, dialog from experimental to canonical v0.1. For each:

- Update status labels in `index.html` and its `docs/*.md` from "Experimental" to "Canonical · v0.1" (keeping honest limits: "not yet contrast-audited in all pairings" where true).
- Ensure consistent material grammar: fill, rim, highlight, underside, depth, shape, and a clear state set (rest, hover where relevant, focus-visible, press, held, release, disabled where meaningful, reduced motion).
- Add missing disabled states where meaningful for canonical status (button, input, switch/checkbox, tabs) and document them.
- Make press/release feedback consistent across specimens (shared squash variables and spring curve).
- Keep all native semantics, keyboard paths, and recipes; refresh recipes so they reflect canonical markup.
- Update `docs/BUTTON.md`, `CARD.md`, `INPUT.md`, `SWITCH.md`, `TABS.md`, `DIALOG.md` to canonical status, including limits still open.

### 2a. Shared component stylesheet and honest recipes

Extract the reusable component layer (tokens plus `.jelly-button`, `.jelly-card-*`, `.jelly-field`, `.jelly-switch*`, `.jelly-checkbox*`, `.jelly-tab*`, `.jelly-dialog*` rules) into a dedicated stylesheet, e.g. `src/jelly.css`, imported by the site. Page chrome and demo-only styles stay in `src/styles.css`.

The `<details>` recipes in `index.html` and the playground's generated CSS quote from that same component layer (with tokens resolved where a self-contained block is shown), so "canonical" and "framework-independent" are honest: the CSS a visitor copies is the CSS the site runs. The playground output is a single self-contained CSS block with resolved literal values plus a separate CSS-variables block; the JSON output contains the control values and derived tokens.

### 2b. Button activation semantics

The canonical button must not suppress native activation. Key handlers no longer `preventDefault()` on Space/Enter; the pressed state tracks keydown/keyup for visual feedback while the native `click` still fires on release. The demo button's activation shows a short status message (e.g. "Activated. This specimen has no product action.") in the live region and briefly pulses the surface, so native activation is observable without inventing a fake destination. `BUTTON.md` documents this contract.

### 3. Playground

Replace/extend the current hero specimen controls with a dedicated **Playground** section (the hero keeps a compact live demo and links to it). The playground:

- Shows a live jelly button specimen on a stage, plus a small card preview that shares the same tokens so the material is visible on more than one surface. One generator (button) owns the HTML/CSS/JSON output; the card preview is illustrative.
- Controls: fill color, accent color, rim color, radius, highlight intensity, depth, squash intensity, and motion preset (Snappy / Bouncy / Gentle), plus reduced-motion preview.
- Explains when settings hurt legibility, cause layout collision, or make motion too intense (inline warnings, e.g. low contrast fill vs label, extreme squash, very large radius).
- Output tabs: CSS variables, HTML, CSS (self-contained, resolved values), and JSON. Each output is copyable with the existing copy-button pattern.
- Keyboard operable, reduced-motion aware, no external dependencies.
- Generated CSS is framework-independent and matches the canonical specimen markup.

### 4. Status, feedback, and contribution surfaces

- A compact **status strip / release panel** on the page: version 0.1, "Proposed reference", the maturity-label legend, and what is canonical vs still open (contrast audit, light theme, etc.).
- A **feedback/contribute** section: how to open an issue or comment, what feedback is useful, link to `docs/DECISIONS.md`, `ROADMAP.md`, and a new `CHANGELOG.md`.
- **Contribution path is issues-only until a license is chosen.** `CONTRIBUTING.md` explains that feedback, accessibility evidence, and proposals are welcome as issues, and that code pull requests cannot be merged until the license decision is recorded (per `README.md`). The README license note gets the same plain statement.
- Add `docs/CHANGELOG.md` for 0.1 and a `CONTRIBUTING.md` at repo root.
- Update `README.md` (status, start-here links, run instructions, license note), `docs/ROADMAP.md` (check off completed 0.1 items, add 0.1 notes), `docs/SITE-PLAN.md` if needed, `docs/DECISIONS.md` (D-004 amendment; maturity-label definition; decisions for playground output format and canonical status), and `docs/ACCESSIBILITY.md` (new implementation map and re-measured draft snapshot).

### 5. Copy and polish

- Keep the existing voice: clear, restrained, a little playful in headings; no hype or false claims.
- Tighten section intros where needed; add playground, status, and feedback copy.
- Ensure every anchor, guide link, and recipe link still resolves; internal doc links use relative paths where already relative, and repo links stay accurate.
- Update `<title>`/meta description if needed to match the playful direction without overclaiming.

## What is left to the builder

- Exact visual composition of blobs, gloss layers, and accent placement.
- Exact control set layout and generated-code formatting in the playground.
- Choice of added accent token name/value (re-measure any contrast pairs it touches and record them).
- Whether to keep the hero's existing intensity/reduced-motion controls as-is or simplify them once the playground exists (keep behavior discoverable either way).
- Specific wording of warnings and status copy within the voice above.
- Implementation details of the disabled states and shared squash variables.
