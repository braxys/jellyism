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
