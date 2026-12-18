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

## D-005 — Start with framework-independent recipes

**Status:** Draft  
**Decision:** Vanilla HTML/CSS is the first canonical implementation; framework adapters can follow.  
**Reason:** The visual and interaction rules should be understandable independently of a component framework.

## D-006 — Use the current slice's typography as an art-direction choice

**Status:** Accepted for the reference slice; experimental for the standard  
**Decision:** Use Plus Jakarta Sans for display and body text, and DM Mono for code and token labels.  
**Reason:** The current reference site needs a friendly, legible sans paired with a clear monospace face while remaining framework-independent.  
**Consequence:** These fonts describe the site's current art direction and are not stable typography requirements for Jellyism components. Revisit the choice before a stable specification.
