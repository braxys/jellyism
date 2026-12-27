# Jellyism

**A design language for interfaces that feel alive.**

Jellyism is an open reference project for a playful, tactile interface style: soft-looking surfaces that respond to touch with controlled squash, stretch, and spring-back.

This repository is being prepared as a design standard and learning resource. It is not the source of, nor affiliated with, existing projects that use the name Jelly UI.

## What Jellyism is for

- Explain the visual and interaction rules that make an interface feel like Jelly.
- Show those rules through hands-on examples and a small playground.
- Provide framework-independent tokens and implementation recipes.
- Document accessibility, motion, and performance requirements alongside each pattern.
- Give the community a clear way to suggest and review changes.

## Project status

**0.1 proposed reference slice.** The site has six canonical v0.1 specimens (button, card, input, switch, tabs, dialog), an interactive playground, and a documented status and feedback path. "Canonical" means this repository's reference implementation — not a validated stable standard.

## Start here

- [Design foundation](design/FOUNDATION.md)
- [Site plan](docs/SITE-PLAN.md)
- [Roadmap](docs/ROADMAP.md)
- [Decision log](docs/DECISIONS.md)
- [Changelog](docs/CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Button specimen](docs/BUTTON.md)
- [Card specimen](docs/CARD.md)
- [Input specimen](docs/INPUT.md)
- [Switch specimen](docs/SWITCH.md)
- [Tabs specimen](docs/TABS.md)
- [Dialog specimen](docs/DIALOG.md)
- [Accessibility and performance review](docs/ACCESSIBILITY.md)

## Run the reference site locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`,
preview that build with `npm run preview`, and run the logic tests with `npm test`.

## Working definition

> Jellyism is a soft material language for interfaces that respond to touch.

The visual surface suggests a soft, elastic material. Interaction brings that material to life: it deforms under pressure and settles back into shape. The response is purposeful, restrained, and accessible.

## Naming note

“Jelly UI” is already used by component libraries and other projects. **Jellyism** names this reference project and its proposed design movement. The repository will describe related projects accurately and will not imply that they follow or endorse this specification.

## License

No license is recorded yet. Until one is chosen, code contributions cannot be accepted; feedback, accessibility evidence, and proposals are welcome as issues. See [CONTRIBUTING.md](CONTRIBUTING.md).
