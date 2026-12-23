# Jellyism 0.1 Playful Reference Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship Jellyism 0.1 — a fun, unmistakably Jelly reference site with six canonical component specimens, a real code-generating playground, and honest status/contribution docs.

**Architecture:** Split the reusable Jelly component layer into `src/jelly.css` (tokens + `.jelly-*` component rules) that the site actually runs and the recipes/playground quote. Reshape `index.html` + `src/styles.css` into a full-page "candy gel, calm docs" art direction. Add `src/playground.js` as a pure generator (`buildPlaygroundOutput(state)`) plus a DOM controller, and extend `src/main.js` for button activation semantics and new controls. Docs are updated to match.

**Tech Stack:** Vite 6, vanilla HTML/CSS/ES modules, Node's built-in `node:test` for pure-logic tests. No runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-23-jellyism-0-1-design.md`

## Global Constraints

- Stack stays Vite 6 + vanilla HTML/CSS/JS; no runtime dependencies added. `node:test` is built in and used only for tests.
- Fonts stay Plus Jakarta Sans + DM Mono (Google Fonts import already in `src/styles.css`).
- Any new/changed color pair used for text must be measured with the WCAG relative-luminance formula and recorded in `docs/ACCESSIBILITY.md`. Existing recorded pairs must stay unchanged: `#FFF6FF/#170F2E` 17.37:1, `#CBBDEE/#170F2E` 10.53:1, `#3EE0FF/#170F2E` 11.63:1, `#B4F03C/#170F2E` 13.52:1, `#FFF6FF/#2A1D52` 14.24:1, `#CBBDEE/#21163F` 9.63:1, `#170F2E/#FF4FA8` 6.06:1.
- New accent token `--jelly-grape: #9B7BFF` (5.83:1 on `#170F2E`, 4.78:1 on `#2A1D52`).
- All decorative blobs are `aria-hidden="true"` and `pointer-events: none`; text never sits directly on a gradient/blob without a solid backing.
- Every interactive specimen keeps native semantics, keyboard access, visible `:focus-visible`, and a reduced-motion path. Manual preview class is `.is-reduced-motion` on `<html>`; system preference via `prefers-reduced-motion: reduce`.
- Maturity labels: Proposed (spec), Canonical (this repo's reference implementation, not validated), Experimental (exploratory), Stable (validated; reserved).
- Contribution path is issues-only until a license is chosen. Do not invite code PRs.
- Repo is public at `https://github.com/braxys/jellyism`; keep existing repo links accurate and use relative links for same-repo docs.
- Voice: clear, restrained, a little playful in headings; no hype, no claims of accessibility conformance or ecosystem adoption.
- Button demo activation message exact string: `Activated. This specimen has no product action.`
- Playground warnings exact strings: `Low contrast: label is hard to read on this fill.` / `Extreme squash: this can look like a layout error.` / `Very large radius: the surface may clip or look like a pill.` / `Reduced motion preview is on: squash is shown as an outline instead.`
- Motion presets: `snappy` (duration 90ms, squash multiplier 0.85), `bouncy` (140ms, 1.0), `gentle` (200ms, 0.65). Squash formula stays: `squashX = 1 + (intensity/100) * mult * 0.14`, `squashY = 1 - (intensity/100) * mult * 0.11`.
- Commit messages follow existing conventional style (`feat:`, `docs:`, `fix:`), one commit per task.

## Review Focus

1. **Reduced motion with playground controls:** changing motion preset or squash while reduced motion is on must not produce squash animation; it shows the outline cue and the reduced-motion warning. Test: playground generator test asserts CSS includes no transform transition under reduced motion and the warning string is present.
2. **Extreme playground values:** squash intensity 100 and radius 999 on the playground must still render without overlapping neighboring layout and must raise the matching warnings. Test: generator clamps radius output to 999px and emits the extreme-squash and large-radius warnings.
3. **Invalid or missing hex input:** a malformed fill color in the playground must not emit broken CSS; it falls back to `#B4F03C` and keeps generating valid output. Test: generator normalizes `#abc` to `#aabbcc`, falls back on `not-a-color`.
4. **Button keyboard activation:** holding Space/Enter must show the pressed state and releasing must fire native activation exactly once (no suppressed click). Test: manual DOM check in `src/main.js` review — keydown does not call `preventDefault`, click handler sets the activation message; covered by a pure `buttonStatusText(kind)` helper test if extracted.
5. **Nested interactive content in the card:** the canonical card stays one native link with no nested links/buttons. Test: structural check of `index.html` in the final review (`jelly-card-demo` contains no `a`, `button`, `input`).

---

### Task 1: Maturity labels and decision log

**Files:**
- Modify: `docs/DECISIONS.md`
- Modify: `docs/ACCESSIBILITY.md:60-64`
- Modify: `design/FOUNDATION.md:3-4`

**Interfaces:**
- Consumes: nothing.
- Produces: the four-label vocabulary (Proposed, Canonical, Experimental, Stable) used by all later tasks' docs and UI status chips.

- [ ] **Step 1: Amend `docs/DECISIONS.md`**

Add at the end:

```md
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
**Decision:** Extract the reusable Jelly component layer into `src/jelly.css`. The site imports it; recipes and the playground generate CSS from the same layer (playground resolves literal values).  
**Reason:** The previous recipes were hand-written illustrations that could drift from the running styles.  
**Consequence:** Changing a canonical component rule means changing `src/jelly.css`.

## D-010 — Contribution is issues-only until licensing

**Status:** Accepted for 0.1  
**Decision:** Invite issues, feedback, accessibility evidence, and proposals; do not invite code pull requests until a license is recorded.  
**Reason:** `README.md` already requires a license before accepting external contributions.  
**Consequence:** `CONTRIBUTING.md` and the site feedback section state the limitation plainly.
```

- [ ] **Step 2: Fix the accessibility gate wording**

In `docs/ACCESSIBILITY.md`, replace the last line (`Do not label a component canonical or a token accessible until...`) with:

```md
Do not label a component **stable** or a token accessible until the checks above have evidence recorded in a future review note. **Canonical** means this repository's reference implementation; it does not claim validation.
```

- [ ] **Step 3: Update `design/FOUNDATION.md` status line**

Change `**Status:** Draft 0.1` to `**Status:** Draft 0.1 — proposed reference; components are canonical v0.1 unless marked experimental.` and add a short "Maturity labels" bullet list mirroring D-007 under `## Positioning`.

- [ ] **Step 4: Verify and commit**

Run: `Select-String -Path docs/DECISIONS.md -Pattern "D-007|D-008|D-009|D-010"` — expect four matches.
Run: `Select-String -Path docs/ACCESSIBILITY.md -Pattern "stable"` — expect the new sentence.

```bash
git add docs/DECISIONS.md docs/ACCESSIBILITY.md design/FOUNDATION.md
git commit -m "docs: define maturity labels and 0.1 decisions"
```

---

### Task 2: Extract the Jelly component stylesheet

**Files:**
- Create: `src/jelly.css`
- Modify: `src/styles.css` (remove moved component rules, keep page chrome/demo styles, import `jelly.css`)
- Modify: `index.html:10` (link stays on `/src/styles.css`; `styles.css` imports `jelly.css`)

**Interfaces:**
- Consumes: existing selectors and tokens in `src/styles.css` lines 1–21, 378–443, 1015–1132, 1191–1259, 1357–1429, 1471–1525, 1546–1589, 1809–1867.
- Produces: `src/jelly.css` containing `:root` tokens plus `.jelly-button`, `.jelly-surface`, `.jelly-highlight`, `.jelly-label`, `.jelly-card-*`, `.jelly-field`, `.field-surface`, `.jelly-switch*`, `.jelly-checkbox*`, `.jelly-tab*`, `.jelly-dialog`, `.dialog-surface` and their reduced-motion rules. `src/styles.css` keeps `.is-reduced-motion` rules that target page-level demo classes.

- [ ] **Step 1: Create `src/jelly.css`**

Move the `:root` token block from `src/styles.css` (lines 3–21) into `src/jelly.css`, add `--jelly-grape: #9b7bff;`, and move the component rule blocks listed above. Add a top comment:

```css
/* Jellyism canonical component layer · v0.1
   Imported by the site and quoted by recipes and the playground.
   Page chrome and demo-only styles live in src/styles.css. */
```

Keep the exact existing declarations for every moved selector; do not change values in this task.

- [ ] **Step 2: Update `src/styles.css`**

Replace the `:root` block with `@import url('./jelly.css');` at the top (after the Google Fonts import). Delete the moved component blocks. Keep `.is-reduced-motion` page rules that reference `.jelly-*` (they are allowed to live in `styles.css`; add a short comment `/* Demo-state overrides for the canonical layer */`).

- [ ] **Step 3: Verify the build and page**

Run: `npm install` then `npm run build` — expect a successful Vite build with no CSS errors.
Run: `npm run dev` (or `vite preview` after build) and confirm the home page still renders all six specimens with the same look (manual check).

- [ ] **Step 4: Commit**

```bash
git add src/jelly.css src/styles.css index.html
git commit -m "refactor: extract canonical jelly component stylesheet"
```

---

### Task 3: Shared squash variables, disabled states, and button activation

**Files:**
- Modify: `src/jelly.css` (add shared motion variables + disabled rules)
- Create: `src/button-feedback.js`
- Create: `tests/button-feedback.test.mjs`
- Modify: `src/main.js:25-102` (button/card handlers)
- Modify: `index.html` (button specimen markup: keep one live button; add `aria-describedby` activation status; update guide copy)

**Interfaces:**
- Consumes: `src/jelly.css` from Task 2.
- Produces: shared CSS custom properties `--jelly-press-duration: 90ms`, `--jelly-release-duration: 470ms`, `--jelly-spring: cubic-bezier(0.18, 1.32, 0.3, 1)`, `--jelly-squash-x`, `--jelly-squash-y` (aliases of existing `--squash-x`/`--squash-y` kept for compatibility); JS helper `setPressed(next, source)` unchanged signature; `src/button-feedback.js` exports `ACTIVATION_MESSAGE = 'Activated. This specimen has no product action.'` and `buttonStatusText(kind, { source = 'pointer', reduced = false } = {})` where `kind` is `'press' | 'release' | 'activate'`; click handler on `#jelly-button` sets `demoStatus.textContent = buttonStatusText('activate')` and adds/removes `.is-activated` for 320ms.

- [ ] **Step 1: Add motion variables and disabled styles to `src/jelly.css`**

Add to `:root`:

```css
  --jelly-press-duration: 90ms;
  --jelly-release-duration: 470ms;
  --jelly-spring: cubic-bezier(0.18, 1.32, 0.3, 1);
```

Use these variables in `.jelly-button .jelly-surface` transitions (replacing the literal `90ms` and `470ms`), in `.jelly-card-demo.is-pressed .jelly-card-surface` (replace its `90ms`), and add:

```css
.jelly-button:disabled,
.jelly-button[aria-disabled='true'] {
  cursor: not-allowed;
  opacity: 0.55;
}
.jelly-button:disabled .jelly-surface,
.jelly-button[aria-disabled='true'] .jelly-surface {
  box-shadow: inset 0 4px 0 rgba(255, 255, 255, 0.18), inset 0 -8px 0 rgba(91, 125, 19, 0.14);
  transform: none;
}
.jelly-field:has(input:disabled),
.jelly-field:has(textarea:disabled) {
  opacity: 0.6;
}
.jelly-switch-row input:disabled + .jelly-switch,
.jelly-checkbox-row input:disabled + .jelly-checkbox {
  opacity: 0.5;
  cursor: not-allowed;
}
.jelly-tab:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
```

Also add `.jelly-button.is-activated .jelly-surface { animation: jelly-pulse 320ms var(--jelly-spring); }` with a `@keyframes jelly-pulse { 0% { transform: scale(1); } 45% { transform: scale(1.06, 0.95); } 100% { transform: scale(1); } }`, and disable it under `.is-reduced-motion` and `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 2: Write the failing button-feedback test**

Create `tests/button-feedback.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVATION_MESSAGE, buttonStatusText } from '../src/button-feedback.js';

test('activation message is exact', () => {
  assert.equal(ACTIVATION_MESSAGE, 'Activated. This specimen has no product action.');
  assert.equal(buttonStatusText('activate'), ACTIVATION_MESSAGE);
});

test('press and release messages vary by source and reduced motion', () => {
  assert.equal(buttonStatusText('press', { source: 'keyboard' }), 'Held with the keyboard.');
  assert.equal(buttonStatusText('press', { source: 'pointer' }), 'Held. The surface gives under pressure.');
  assert.equal(buttonStatusText('release', { reduced: true }), 'Released. Reduced motion keeps the state change clear.');
  assert.equal(buttonStatusText('release'), 'Released. The surface springs back.');
});
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `node --test tests/` — expect failure because `src/button-feedback.js` does not exist.

- [ ] **Step 4: Implement `src/button-feedback.js` and fix keyboard activation in `src/main.js`**

Create `src/button-feedback.js` exporting `ACTIVATION_MESSAGE` and `buttonStatusText(kind, { source = 'pointer', reduced = false } = {})` returning the exact strings above (activate returns `ACTIVATION_MESSAGE`; press keyboard/pointer as tested; release reduced/normal as tested; unknown kind falls back to `'Press, hold, then release.'`).

In `src/main.js`, import `{ ACTIVATION_MESSAGE, buttonStatusText }` from `./button-feedback.js`, replace the inline status strings in `setPressed` with `buttonStatusText('press', { source })` / `buttonStatusText('release', { reduced: root.classList.contains('is-reduced-motion') })`, and replace the `keydown`/`keyup` handlers on `jellyButton` with handlers that do not call `preventDefault()`:

```js
jellyButton.addEventListener('keydown', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  if (event.repeat) return;
  setPressed(true, 'keyboard');
});
jellyButton.addEventListener('keyup', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  setPressed(false, 'keyboard');
});
```

Add:

```js
jellyButton.addEventListener('click', () => {
  demoStatus.textContent = buttonStatusText('activate');
  jellyButton.classList.remove('is-activated');
  void jellyButton.offsetWidth;
  jellyButton.classList.add('is-activated');
  window.setTimeout(() => jellyButton.classList.remove('is-activated'), 320);
});
```

Note: pointer clicks also fire `click` after `pointerup`; the release message is replaced by the activation message, which is the intended observable result.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `node --test tests/` — expect all tests passing.

- [ ] **Step 6: Update button docs and markup notes**

In `index.html` button guide, change the line that says the button "performs no action beyond feedback" to explain that activation reports a status message in the live region and performs no product action. Keep `aria-describedby="demo-status"`.

- [ ] **Step 7: Verify**

Run: `npm run build` — expect success.
Run: `npm run dev`, focus the button, hold Space — surface compresses; release — native click fires and the status text reads `Activated. This specimen has no product action.` (manual check).

- [ ] **Step 8: Commit**

```bash
git add src/jelly.css src/button-feedback.js tests/button-feedback.test.mjs src/main.js index.html
git commit -m "feat: restore native button activation and add disabled states"
```

---

### Task 4: Playground generator module (pure logic + tests)

**Files:**
- Create: `src/playground.js`
- Create: `tests/playground.test.mjs`
- Modify: `package.json` (add `"test": "node --test tests/"`)

**Interfaces:**
- Consumes: motion preset values and formula from Global Constraints.
- Produces:
  - `DEFAULTS = { fill: '#B4F03C', accent: '#FF4FA8', rim: '#4A3A80', radius: 28, highlight: 58, depth: 58, squash: 58, preset: 'bouncy', reducedMotion: false }`
  - `normalizeHex(value, fallback)` → lowercase `#rrggbb` or `fallback` when invalid.
  - `deriveTokens(state)` → `{ squashX, squashY, label, contrast, warnings }` where `label` is `'#100A23'` or `'#FFF6FF'` (whichever has higher contrast against `fill`), `contrast` is the ratio to 2 decimals, `warnings` is an array of the exact warning strings in Global Constraints.
  - `buildPlaygroundOutput(state)` → `{ cssVars, html, css, json }` (all strings; `json` is pretty-printed `JSON.stringify(..., null, 2)`).
  - DOM controller `initPlayground()` exported and called from `src/main.js`; it no-ops when `#playground-stage` is absent.

- [ ] **Step 1: Write the failing tests**

Create `tests/playground.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, normalizeHex, deriveTokens, buildPlaygroundOutput } from '../src/playground.js';

test('normalizeHex expands short hex and lowercases', () => {
  assert.equal(normalizeHex('#AbC', '#000000'), '#aabbcc');
  assert.equal(normalizeHex('B4F03C', '#000000'), '#b4f03c');
  assert.equal(normalizeHex('not-a-color', '#B4F03C'), '#B4F03C');
});

test('deriveTokens picks the readable label and flags low contrast', () => {
  const good = deriveTokens({ ...DEFAULTS, fill: '#B4F03C' });
  assert.equal(good.label, '#100A23');
  assert.equal(good.contrast, 14.2);
  assert.deepEqual(good.warnings, []);

  const bad = deriveTokens({ ...DEFAULTS, fill: '#777777' });
  assert.equal(bad.label, '#100A23');
  assert.ok(bad.contrast < 4.5);
  assert.ok(bad.warnings.includes('Low contrast: label is hard to read on this fill.'));
});

test('squash formula follows preset multiplier', () => {
  const snappy = deriveTokens({ ...DEFAULTS, squash: 100, preset: 'snappy' });
  assert.equal(snappy.squashX, 1.119);
  assert.equal(snappy.squashY, 0.906);
  const gentle = deriveTokens({ ...DEFAULTS, squash: 100, preset: 'gentle' });
  assert.equal(gentle.squashX, 1.091);
  assert.equal(gentle.squashY, 0.928);
});

test('extreme values produce warnings', () => {
  const out = deriveTokens({ ...DEFAULTS, squash: 100, radius: 999 });
  assert.ok(out.warnings.includes('Extreme squash: this can look like a layout error.'));
  assert.ok(out.warnings.includes('Very large radius: the surface may clip or look like a pill.'));
});

test('reduced motion warns and removes transform transitions in CSS', () => {
  const out = buildPlaygroundOutput({ ...DEFAULTS, reducedMotion: true });
  assert.ok(out.json.includes('"reducedMotion": true'));
  assert.ok(out.css.includes('prefers-reduced-motion') || out.css.includes('no squash'));
  assert.ok(!out.css.includes('transform 90ms'));
  assert.ok(out.css.includes('transition: none'));
});

test('CSS output is self-contained with resolved values', () => {
  const out = buildPlaygroundOutput({ ...DEFAULTS, fill: '#3EE0FF', radius: 36 });
  assert.ok(out.css.includes('#3ee0ff'));
  assert.ok(out.css.includes('border-radius: 36px'));
  assert.ok(out.css.includes('.jelly-button'));
  assert.ok(out.html.includes('class="jelly-button"'));
  assert.ok(out.cssVars.includes('--jelly-lime: #3ee0ff'));
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/` — expect failures because `src/playground.js` does not exist.

- [ ] **Step 3: Implement `src/playground.js`**

Export `DEFAULTS`, `MOTION_PRESETS` (`{ snappy: { duration: 90, squashMultiplier: 0.85, label: 'Snappy' }, bouncy: { duration: 140, squashMultiplier: 1, label: 'Bouncy' }, gentle: { duration: 200, squashMultiplier: 0.65, label: 'Gentle' } }`), `normalizeHex`, `contrastRatio`, `deriveTokens`, `buildPlaygroundOutput`, and `initPlayground`.

Rules:
- `deriveTokens` clamps `radius` 0–999, `highlight`/`depth`/`squash` 0–100; `squashX = Number((1 + (squash/100) * mult * 0.14).toFixed(3))`, `squashY = Number((1 - (squash/100) * mult * 0.11).toFixed(3))`.
- Label color = higher contrast of `#100A23` vs `#FFF6FF` against fill; warning when best contrast < 4.5. Extreme squash warning when `squash >= 90`; large radius warning when `radius >= 120`; reduced-motion warning when `reducedMotion`.
- `css` output: a self-contained stylesheet string using literal values, containing `.jelly-button`, `.jelly-surface`, `.jelly-highlight`, `.jelly-label`, `:focus-visible`, and a `@media (prefers-reduced-motion: reduce)` block that sets `transition: none` and removes the squash transform. Under `reducedMotion: true` the base block also uses `transition: none`.
- `cssVars` output: `:root { ... }` with `--jelly-fill`, `--jelly-accent`, `--jelly-rim`, `--jelly-radius`, `--jelly-highlight`, `--jelly-depth`, `--jelly-squash-x`, `--jelly-squash-y`, `--jelly-press-duration`, `--jelly-release-duration`, `--jelly-label`, plus the compatibility aliases `--jelly-lime: <normalized fill>`, `--jelly-pink: <normalized accent>`, `--jelly-rim: <normalized rim>`.
- `html` output: the canonical button layer markup (`<button class="jelly-button" type="button">` with `jelly-surface`, `jelly-highlight`, `jelly-label`).
- `json` output: `{ version: '0.1', component: 'button', tokens: {...}, derived: { squashX, squashY, label, contrast }, preset }`.
- `initPlayground` wires `#pg-fill`, `#pg-accent`, `#pg-rim`, `#pg-radius`, `#pg-highlight`, `#pg-depth`, `#pg-squash`, `#pg-preset`, `#pg-reduced`, the live preview `#pg-preview-button`, the card preview `#pg-preview-card`, warning list `#pg-warnings`, output tabs `.pg-tab` / panels `.pg-panel`, copy buttons `.pg-copy`, and a live status `#pg-status`. Use `input`/`change` listeners; update preview CSS variables on the preview stage (`--pg-*` custom properties); output tab switching uses `aria-selected` + `hidden` with arrow-key support like the existing tabs.
- `src/playground.js` must have no top-level DOM access so Node tests can import it; all `document` usage stays inside `initPlayground()`.

- [ ] **Step 4: Run tests and verify they pass**

Run: `node --test tests/` — expect all tests passing.

- [ ] **Step 5: Commit**

```bash
git add src/playground.js tests/playground.test.mjs package.json
git commit -m "feat: add playground generator with tests"
```

---

### Task 5: Playground markup and wiring

**Files:**
- Modify: `index.html` (new Playground section; hero specimen keeps compact demo + link to `#playground`)
- Modify: `src/styles.css` (playground layout, stage, controls, output tabs, warnings)
- Modify: `src/main.js` (import and call `initPlayground()`)

**Interfaces:**
- Consumes: `initPlayground`, `DEFAULTS`, `buildPlaygroundOutput` from Task 4; `src/jelly.css` from Task 2.
- Produces: DOM ids/classes listed in Task 4's `initPlayground` rule; section `#playground` replacing the old anchor on the hero card (hero card gets `id="hero-specimen"` and its "Explore the playground" link points to `#playground`).

- [ ] **Step 1: Add the Playground section to `index.html`**

Place it after the Motion grammar section (`#motion-grammar`) and before `#card-specimen`. Structure:

```html
<section class="reference-section container playground-section" id="playground" aria-labelledby="playground-title">
  <div class="reference-heading">
    <div>
      <p class="eyebrow"><span class="eyebrow-line"></span> 05 / Playground · Canonical v0.1</p>
      <h2 id="playground-title">Squish it your way.</h2>
    </div>
    <p>Change the fill, rim, shape, gloss, depth, and squash. The live button and card update instantly, and the output panels give you framework-independent CSS, HTML, and JSON to copy.</p>
  </div>

  <div class="playground-layout">
    <div class="pg-stage" id="pg-stage">
      <span class="pg-blob pg-blob-one" aria-hidden="true"></span>
      <span class="pg-blob pg-blob-two" aria-hidden="true"></span>
      <button class="jelly-button" id="pg-preview-button" type="button">
        <span class="jelly-surface" aria-hidden="true"><span class="jelly-highlight"></span></span>
        <span class="jelly-label">Press me</span>
      </button>
      <div class="pg-card-preview" id="pg-preview-card" aria-hidden="true">
        <span class="jelly-card-surface"><span class="jelly-card-gloss"></span></span>
        <span class="pg-card-copy">Card preview</span>
      </div>
      <p class="pg-status" id="pg-status" aria-live="polite">Defaults loaded.</p>
    </div>

    <form class="pg-controls" id="pg-controls" onsubmit="return false">
      <!-- color inputs: #pg-fill, #pg-accent, #pg-rim (type=color) -->
      <!-- ranges: #pg-radius (0-999 step 1, value 28), #pg-highlight (0-100, 58), #pg-depth (0-100, 58), #pg-squash (0-100, 58) -->
      <!-- select: #pg-preset (snappy, bouncy selected, gentle) -->
      <!-- checkbox: #pg-reduced -->
      <ul class="pg-warnings" id="pg-warnings" aria-live="polite"></ul>
    </form>
  </div>

  <div class="pg-output">
    <div class="jelly-tab-list pg-tabs" role="tablist" aria-label="Playground output formats">
      <button class="jelly-tab is-selected" id="pg-tab-cssvars" type="button" role="tab" aria-selected="true" aria-controls="pg-panel-cssvars" tabindex="0">CSS variables</button>
      <button class="jelly-tab" id="pg-tab-html" type="button" role="tab" aria-selected="false" aria-controls="pg-panel-html" tabindex="-1">HTML</button>
      <button class="jelly-tab" id="pg-tab-css" type="button" role="tab" aria-selected="false" aria-controls="pg-panel-css" tabindex="-1">CSS</button>
      <button class="jelly-tab" id="pg-tab-json" type="button" role="tab" aria-selected="false" aria-controls="pg-panel-json" tabindex="-1">JSON</button>
    </div>
    <div class="pg-panels">
      <div class="pg-panel" id="pg-panel-cssvars" role="tabpanel" aria-labelledby="pg-tab-cssvars" tabindex="0"><button class="copy-button pg-copy" type="button" data-copy="cssvars">Copy</button><pre><code id="pg-out-cssvars"></code></pre></div>
      <!-- same shape for html, css, json panels with ids pg-out-html, pg-out-css, pg-out-json -->
    </div>
  </div>
</section>
```

Every label must be visible (`<label for="pg-fill">Fill</label>` etc.), ranges show an `<output>` value, and each control row has helper text where needed. Use `type="color"` for the three color controls with a hex text fallback? No — `type="color"` only, plus its value shown as text.

- [ ] **Step 1a: Renumber sections and update links**

Because Playground becomes section 05, renumber the following section eyebrows in `index.html`: card `06 / Card`, input `07 / Input`, switch `08 / Switch`, tabs `09 / Tabs`, dialog `10 / Dialog`; add `Playground` and `Contribute` links to the header nav and to `.guide-links`; change the hero card wrapper id to `hero-specimen`; make the hero "Explore the playground" button and the closing "Try the response" button point to `#playground`. Task 7's new feedback section uses `11 / Feedback and contribution`.

- [ ] **Step 2: Add playground styles to `src/styles.css`**

Two-column layout (`minmax(0, 1.1fr) minmax(300px, 0.9fr)`), stack under 900px. Stage uses solid `--jelly-surface-quiet` backing with blob accents (`pointer-events: none`). Controls panel uses the same panel treatment as other contracts. Output panel uses `.jelly-tab-list` styling and dark `<pre>` blocks. Add `.pg-preview-card` small card preview (140px tall) that consumes `--pg-fill`/`--pg-rim`/`--pg-radius` variables set by JS. All new text uses existing approved pairs. Add reduced-motion overrides for any transitions.

- [ ] **Step 3: Wire `initPlayground()` in `src/main.js`**

```js
import { initPlayground } from './playground.js';
initPlayground();
```

Place after the existing initialization calls. `initPlayground()` must not throw when the section is absent (e.g. if markup changes).

- [ ] **Step 4: Verify**

Run: `npm run build` — expect success.
Run: `node --test tests/` — expect pass.
Manual: change fill to `#3EE0FF` → preview button turns cyan and output panels update; set radius to 999 → large-radius warning appears; enable reduced-motion preview → squash disabled and warning shown; switch tabs with arrow keys; copy buttons copy the active output.

- [ ] **Step 5: Commit**

```bash
git add index.html src/styles.css src/main.js
git commit -m "feat: add interactive playground section"
```

---

### Task 6: Full-page Jelly art direction

**Files:**
- Modify: `index.html` (hero blob cluster, sticky glossy header, section dividers/eyebrow blob markers, closing panel, footer, status strip)
- Modify: `src/styles.css` (art direction styles, hero blobs, nav pills, panel gloss/underside, reveal motion, reduced-motion overrides)
- Modify: `src/jelly.css` (only if a shared component surface needs a gloss/rim tweak; keep contract values)

**Interfaces:**
- Consumes: all existing sections and IDs; new `--jelly-grape` token from Task 2.
- Produces: new decorative classes `.jelly-blob`, `.blob-a/b/c`, `.section-divider`; sticky header `.site-header.is-stuck` behavior via CSS `position: sticky`; status strip `.status-strip` (content per Task 7).

- [ ] **Step 1: Hero art direction**

In `index.html` hero, add `<div class="hero-blobs" aria-hidden="true">` with 3–4 `<span class="jelly-blob blob-a|b|c"></span>` shapes. In `src/styles.css`, style them as layered radial-gradient candy blobs with blur, low opacity, `position: absolute`, `pointer-events: none`, `z-index: -1` inside `.hero` (`position: relative; isolation: isolate`). Add a very slow drift animation (`@keyframes blob-drift`, 18–26s, translate/rotate only, small distance) disabled under `prefers-reduced-motion` and `.is-reduced-motion`. Keep text on solid backing: hero copy sits above blobs with no gradient text.

- [ ] **Step 2: Header and nav pills**

Make `.site-header` sticky (`position: sticky; top: 0; z-index: 10`) with translucent `rgba(23, 15, 46, 0.82)` background and `backdrop-filter: blur(14px)`, bottom border. Style nav links as pill chips: padding `8px 14px`, radius 999px, transparent border; hover/focus-visible gets `background: rgba(180, 240, 60, 0.12)`, `border-color: rgba(180, 240, 60, 0.35)`, and a small `translateY(-1px)` with a springy transition. Press (`:active`) squashes `scale(0.97)`. Add `@media (prefers-reduced-motion: reduce)` and `.is-reduced-motion` overrides to remove transforms.

- [ ] **Step 3: Panels, dividers, section framing**

Give `.specimen-card`, `.card-contract`, `.input-contract`, `.toggle-contract`, `.token-reference`, `.tabs-demo`, `.recipe`, `.playground-layout > *` a consistent inflated panel treatment: `border-radius: 28px` (keep smaller radii on nested controls), top inset gloss `inset 0 2px 0 rgba(255,255,255,0.08)`, underside `inset 0 -8px 0 rgba(16,10,35,0.35)`, and rim. Add `.section-divider` blobby divider (a soft 2px gradient bar with rounded ends using lime→pink→cyan at 40% opacity) between major sections, or style the existing `border-top` with a gradient using `::before`. Add `.eyebrow-line` as a small rounded pill (`height: 4px; border-radius: 99px; background: linear-gradient(90deg, var(--jelly-lime), var(--jelly-pink))`).

- [ ] **Step 4: Subtle page reveals**

Add a small `IntersectionObserver` in `src/main.js` that adds `.is-visible` to `.reveal` sections (opacity/translateY 12px → 0/0, 420ms). Mark a handful of major sections with class `reveal`. Respect reduced motion: if `.is-reduced-motion` or system preference, add `.is-visible` immediately without transition. Guard for missing `IntersectionObserver`.

- [ ] **Step 5: Verify**

Run: `npm run build` — expect success.
Manual: hero shows blobs and drift (disable with OS reduced motion); sticky header stays on scroll; nav pills respond; panels have gloss/underside; no text overlaps blobs; mobile width 375px has no horizontal scroll.

- [ ] **Step 6: Commit**

```bash
git add index.html src/styles.css src/main.js src/jelly.css
git commit -m "feat: apply full-page jelly art direction"
```

---

### Task 7: Status strip, feedback/contribution section, and closing polish

**Files:**
- Modify: `index.html` (status strip after hero, feedback section before closing, closing panel copy)
- Modify: `src/styles.css` (status strip, feedback cards, closing panel gloss)
- Create: `CONTRIBUTING.md`
- Create: `docs/CHANGELOG.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: maturity labels from Task 1.
- Produces: page anchors `#status` and `#contribute`; nav updated to include `Playground` and `Contribute`; README start-here list updated.

- [ ] **Step 1: Status strip**

Add after the hero:

```html
<section class="status-strip container" id="status" aria-labelledby="status-title">
  <h2 id="status-title" class="sr-only">Project status</h2>
  <ul class="status-list">
    <li><strong>Proposed</strong> — the specification is a proposal, not an adopted standard.</li>
    <li><strong>Canonical</strong> — the six specimens are this repo's reference implementation for v0.1; not yet validated as stable.</li>
    <li><strong>Still open</strong> — contrast audit, light theme, screen-reader and touch validation.</li>
  </ul>
</section>
```

Add `.sr-only` utility in `src/styles.css` (visually hidden, focusable-safe). Style the strip as a glossy rounded panel with a lime left accent. Keep copy on solid surface.

- [ ] **Step 2: Feedback/contribution section**

Before `.closing-section`:

```html
<section class="reference-section container contribute-section" id="contribute" aria-labelledby="contribute-title">
  <div class="reference-heading">
    <div>
      <p class="eyebrow"><span class="eyebrow-line"></span> 11 / Feedback and contribution</p>
      <h2 id="contribute-title">Help shape the next squeeze.</h2>
    </div>
    <p>Jellyism 0.1 is a proposed reference. Feedback, accessibility evidence, and proposals are welcome as issues. Code pull requests cannot be merged until a license is recorded.</p>
  </div>
  <div class="contribute-grid">
    <article class="contribute-card">
      <h3>Open an issue</h3>
      <p>Use the repository issues to report unclear guidance, missing states, or accessibility problems. Include the browser, input method, and what you expected.</p>
      <a class="text-link" href="https://github.com/braxys/jellyism/issues">github.com/braxys/jellyism/issues</a>
    </article>
    <article class="contribute-card">
      <h3>Share evidence</h3>
      <p>Contrast measurements, screen-reader notes, touch-device observations, and performance traces are the most useful feedback right now.</p>
      <a class="text-link" href="https://github.com/braxys/jellyism/blob/main/docs/ACCESSIBILITY.md">Accessibility review</a>
    </article>
    <article class="contribute-card">
      <h3>Read the decisions</h3>
      <p>See what is decided, what is proposed, and what is still open before suggesting a change.</p>
      <a class="text-link" href="https://github.com/braxys/jellyism/blob/main/docs/DECISIONS.md">Decision log</a>
    </article>
  </div>
</section>
```

Style `.contribute-grid` as 3 columns → 1 on narrow screens; `.contribute-card` uses panel treatment and a candy top strip.

- [ ] **Step 3: Create `CONTRIBUTING.md`**

Content: project status (proposed 0.1, no license yet), issues-only contribution path, what feedback is useful (accessibility evidence, state gaps, copy clarity, playground bugs), how to run locally (`npm install`, `npm run dev`, `npm test`, `npm run build`), what not to send (code PRs until license, large rewrites), and links to `docs/DECISIONS.md`, `docs/ROADMAP.md`, `docs/ACCESSIBILITY.md`, `docs/CHANGELOG.md`. Keep it under ~60 lines.

- [ ] **Step 4: Create `docs/CHANGELOG.md`**

Entry for `0.1.0 — 2026-12-23`: added playground with CSS/HTML/JSON output, canonical v0.1 specimens, shared component stylesheet, full-page Jelly art direction, status strip, feedback section, contribution guide, maturity labels, button native activation. Note "Proposed reference; not a stable standard."

- [ ] **Step 5: Update `README.md`**

- Project status: `0.1 proposed reference slice` — six canonical specimens, playground, status/feedback, docs.
- Start here: add `Playground` note? (playground is on the page; no doc needed) and add `Changelog`, `Contributing`, `Decision log` already there.
- License: state plainly that no license is recorded yet, so code contributions cannot be accepted; feedback via issues is welcome.
- Add `npm test` to run instructions.

- [ ] **Step 6: Verify and commit**

Run: `npm run build`, `node --test tests/` — expect both pass.
Run: `Select-String -Path index.html -Pattern "id=\"status\"|id=\"contribute\""` — expect matches.
Manual: nav anchors reach new sections; status strip reads clearly on mobile.

```bash
git add index.html src/styles.css CONTRIBUTING.md docs/CHANGELOG.md README.md
git commit -m "docs: add status strip, feedback section, and changelog"
```

---

### Task 8: Promote all six specimens to canonical v0.1 docs

**Files:**
- Modify: `docs/BUTTON.md`, `docs/CARD.md`, `docs/INPUT.md`, `docs/SWITCH.md`, `docs/TABS.md`, `docs/DIALOG.md`
- Modify: `index.html` (status labels in section eyebrows and copy: "Experimental" → "Canonical · v0.1"; update hero/guide copy that says "experimental")

**Interfaces:**
- Consumes: maturity labels (Task 1), button activation contract (Task 3), playground (Tasks 4–5).
- Produces: consistent status lines in all six docs: `**Status:** Canonical · v0.1.` followed by a one-sentence limit statement (not validated as stable; open items listed).

- [ ] **Step 1: Update each component doc status + limits**

For each of the six docs:
- Change `**Status:** Experimental · v0.1.` to `**Status:** Canonical · v0.1.` and keep the sentence that it is this repo's reference implementation, not a validated stable component.
- Update the state table with any new disabled state implemented in Task 3 (button, input, switch/checkbox, tabs) and the button's activation behavior (Task 3).
- Remove the "not canonical" wording and replace with "not yet stable: contrast, screen-reader, touch, forced-colors, and browser checks remain open."
- Update recipe code if markup changed in Task 3/5.

- [ ] **Step 2: Update on-page labels**

In `index.html`, replace `Experimental` with `Canonical · v0.1` in section eyebrows (card, input, switch, tabs, dialog, button guide) and any sentence that calls the specimens "experimental while checks are in progress" — rephrase to "canonical for v0.1 while validation is still open." Update the hero eyebrow if needed (`Proposed standard · v0.1` stays).

- [ ] **Step 3: Update `docs/ACCESSIBILITY.md` implementation map**

Change every row's status from `Experimental` to `Canonical · v0.1`, add the Playground row (native controls, keyboard, reduced-motion preview, canonical generator), and update the "Measured draft snapshot" to add `#9B7BFF/#170F2E 5.83:1` and any new pair measured during Task 6. Keep the note that the palette is not approved as a whole.

- [ ] **Step 4: Verify and commit**

Run: `Select-String -Path docs/*.md,index.html -Pattern "Experimental"` — expect only intentional mentions (e.g. maturity-label definition), none as specimen status.
Run: `npm run build` — expect success.

```bash
git add docs/BUTTON.md docs/CARD.md docs/INPUT.md docs/SWITCH.md docs/TABS.md docs/DIALOG.md docs/ACCESSIBILITY.md index.html
git commit -m "docs: promote six specimens to canonical v0.1"
```

---

### Task 9: Roadmap, site plan, and final review

**Files:**
- Modify: `docs/ROADMAP.md`
- Modify: `docs/SITE-PLAN.md` (only if wording conflicts with 0.1 status)
- Modify: `docs/ACCESSIBILITY.md` (final measured pairs)

**Interfaces:**
- Consumes: all prior tasks.
- Produces: 0.1 checklist fully checked except items intentionally deferred; final build and test verification.

- [ ] **Step 1: Update `docs/ROADMAP.md`**

In "Current — First reference slice", replace the opening paragraphs with a concise 0.1 summary (full-page Jelly art direction, six canonical specimens, playground, status/feedback, changelog). Check off in 0.1:
`- [x] Create canonical button, card, input, switch, tabs, and dialog specimens.`
`- [x] Mark the spec as proposed and invite feedback.`
Add a note that "stable" remains gated on validation. Keep 0.2 and 1.0 unchecked.

- [ ] **Step 2: Re-measure any new color pairs**

Run a Node one-liner with the WCAG formula for any new pair introduced in Tasks 6–7 that carries text (e.g. status strip, contribute cards, nav hover text) and record each in `docs/ACCESSIBILITY.md`. Existing recorded ratios must match exactly.

- [ ] **Step 3: Final verification**

Run: `npm install` (if needed), `npm test`, `npm run build` — expect all pass.
Run: `Select-String -Path index.html -Pattern "href=\"#"` and confirm every internal anchor has a matching `id`.
Check card structural rule: `jelly-card-demo` contains no nested `a`, `button`, `input`.
Check reduced-motion: toggle `.is-reduced-motion` on `<html>` and confirm no transforms/animations in blobs, nav, reveals, playground preview.
Check mobile 375px: no horizontal scroll.

- [ ] **Step 4: Commit**

```bash
git add docs/ROADMAP.md docs/SITE-PLAN.md docs/ACCESSIBILITY.md
git commit -m "docs: close out 0.1 roadmap and record validation snapshot"
```
