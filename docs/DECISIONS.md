# Design decisions

## D-001 — Project name: Jellyism

**Status:** Accepted as working name  
**Decision:** Use Jellyism for the open design reference and proposed movement.  
**Reason:** The `-ism` ending reads as a design movement name and distinguishes the project from existing libraries named Jelly UI.  
**Caveat:** Check domain, repository, and trademark conflicts before public launch.

## D-002 — Position the project as an open reference first

**Status:** Accepted for planning  
**Decision:** The initial project documents a proposed design language; it does not claim that the whole Jelly ecosystem has adopted it.  
**Reason:** Existing libraries and references already use Jelly-related terminology.  
**Consequence:** Use clear maturity labels such as proposed, experimental, and stable.

## D-003 — Define Jelly through material and behavior

**Status:** Draft  
**Decision:** Jellyism requires both a soft material impression and meaningful input-driven response. Rounded corners or glossy gradients alone are insufficient.  
**Reason:** This separates the concept from static clay-like styles and generic rounded interfaces.

## D-004 — Use a calm documentation frame around playful specimens

**Status:** Draft  
**Decision:** Keep navigation, reading layout, and long-form documentation clear and steady; concentrate expressive Jelly effects in hero specimens, component demos, and the playground.  
**Reason:** The site must teach a playful style without making the documentation tiring to use.  
**Superseded for 0.1 by D-008:** the whole page now adopts the Jelly art direction while long-form reading stays calm and legible.

## D-005 — Start with framework-independent recipes

**Status:** Draft  
**Decision:** Vanilla HTML/CSS is the first canonical implementation; framework adapters can follow.  
**Reason:** The visual and interaction rules should be understandable independently of a component framework.

## D-006 — Use the current slice's typography as an art-direction choice

**Status:** Accepted for the reference slice; experimental for the standard  
**Decision:** Use Plus Jakarta Sans for display and body text, and DM Mono for code and token labels.  
**Reason:** The current reference site needs a friendly, legible sans paired with a clear monospace face while remaining framework-independent.  
**Consequence:** These fonts describe the site's current art direction and are not stable typography requirements for Jellyism components. Revisit the choice before a stable specification.

## D-007 — Maturity labels

**Status:** Accepted for 0.1  
**Decision:** Use four labels: **Proposed** (the specification is a proposal), **Canonical** (this repository's reference implementation for a component; the source of truth for v0.1 markup, styles, and state contract; does not claim accessibility validation), **Experimental** (exploratory, not yet in the reference implementation), **Stable** (validated against the release gate in `docs/ACCESSIBILITY.md`; reserved for a later release).  
**Reason:** The repo previously used "canonical" both for the reference implementation (`SITE-PLAN.md`) and as a validation-gated label (`ACCESSIBILITY.md`).  
**Consequence:** Component docs, UI status chips, and the accessibility review use these labels consistently. "Stable" is the validation-gated label.

## D-008 — Amend D-004 for a full-page Jelly art direction

**Status:** Accepted for 0.1  
**Decision:** Supersede D-004's "calm frame, playful specimens only" rule. The whole page adopts the Jelly art direction (organic blobs, gloss, candy accents, springy press feedback) while long-form reading, navigation labels, code blocks, and state contracts stay calm and legible.  
**Reason:** Owner direction for the 0.1 release: the design should feel fun and Jelly throughout.  
**Consequence:** Decorative motion stays subtle, disabled under reduced motion, and never applies to controls without input.

## D-009 — Honest recipes share the component stylesheet

**Status:** Accepted for 0.1  
**Decision:** Extract the reusable Jelly component layer into `src/jelly.css`. The site imports it and the component recipes quote it. The playground emits a self-contained mirror of the button layer with resolved literal values, so its output can differ from the canonical defaults and does not import `jelly.css`.  
**Reason:** The previous recipes were hand-written illustrations that could drift from the running styles.  
**Consequence:** Changing a canonical component rule means changing `src/jelly.css`; the playground template in `src/playground.js` must be updated alongside it when the button layer changes.

## D-010 — Contribution is issues-only until licensing

**Status:** Accepted for 0.1  
**Decision:** Invite issues, feedback, accessibility evidence, and proposals; do not invite code pull requests until a license is recorded.  
**Reason:** `README.md` already requires a license before accepting external contributions.  
**Consequence:** `CONTRIBUTING.md` and the site feedback section state the limitation plainly.
