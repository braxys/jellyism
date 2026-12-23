# Contributing to Jellyism

Jellyism is a **proposed reference** at version 0.1. There is no license recorded yet, so code pull requests cannot be accepted at this time. Issues are the contribution path.

## What is useful right now

- **Accessibility evidence** — measured contrast pairs, screen-reader behavior, touch-device notes, forced-colors results, keyboard walkthroughs.
- **State gaps** — a state a specimen does not cover, or a contract that disagrees with the demo.
- **Copy clarity** — wording that is unclear, overclaims, or contradicts `design/FOUNDATION.md`.
- **Playground bugs** — wrong generated output, a warning that does not fire, or a preview that does not match the code it prints.

## How to send feedback

Open an issue at <https://github.com/braxys/jellyism/issues>. Include:

- the page section or document,
- the browser and input method (keyboard, pointer, touch, screen reader),
- what you expected and what happened.

## Run the site locally

```bash
npm install
npm run dev      # local dev server
npm test         # node:test suite
npm run build    # production build
```

## What not to send

- Code pull requests until a license is recorded.
- Large rewrites or new frameworks — the reference stays vanilla HTML, CSS, and ES modules.
- Requests to label anything **Stable** without validation evidence; that label is gated in `docs/ACCESSIBILITY.md`.

## Read first

- [Decision log](docs/DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Accessibility review](docs/ACCESSIBILITY.md)
- [Changelog](docs/CHANGELOG.md)
