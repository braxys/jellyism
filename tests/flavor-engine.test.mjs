import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FLAVORS,
  FLAVOR_LIST,
  DEFAULT_CONFIG,
  WARNING_MESSAGES,
  normalizeHex,
  contrastRatio,
  mixHex,
  deriveFlavorTokens,
  generateCodeExports,
} from '../src/utils/flavorEngine.js';

test('exposes all 5 canonical Jellyism flavors with Jellico color quartets and no emoji slop', () => {
  assert.equal(FLAVOR_LIST.length, 5);
  assert.deepEqual(
    Object.keys(FLAVORS).sort(),
    ['blueberry', 'grape', 'matcha', 'peach', 'strawberry'],
  );
  for (const flavor of FLAVOR_LIST) {
    assert.match(flavor.fill, /^#[0-9a-f]{6}$/i);
    assert.match(flavor.milk, /^#[0-9a-f]{6}$/i);
    assert.match(flavor.ink, /^#[0-9a-f]{6}$/i);
    assert.match(flavor.light, /^#[0-9a-f]{6}$/i);
    assert.match(flavor.deep, /^#[0-9a-f]{6}$/i);
    assert.equal(flavor.emoji, undefined);
    assert.ok(flavor.name.length > 0);
  }
});

test('uses toned-down default satin gloss of 42', () => {
  assert.equal(DEFAULT_CONFIG.gloss, 42);
});

test('normalizes shorthand and invalid hex colors safely', () => {
  assert.equal(normalizeHex('#F0A', '#000000'), '#ff00aa');
  assert.equal(normalizeHex('3B9EFF', '#000000'), '#3b9eff');
  assert.equal(normalizeHex('not-a-color', '#123456'), '#123456');
});

test('mixHex interpolates cleanly between colors', () => {
  assert.equal(mixHex('#000000', '#ffffff', 0), '#000000');
  assert.equal(mixHex('#000000', '#ffffff', 1), '#ffffff');
  assert.equal(mixHex('#000000', '#ffffff', 0.5), '#808080');
});

test('contrastRatio returns 21 for pure black vs pure white', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21);
  assert.equal(contrastRatio('#ef1f52', '#ef1f52'), 1);
});

test('deriveFlavorTokens computes readable label contrast for every preset', () => {
  for (const flavor of FLAVOR_LIST) {
    const tokens = deriveFlavorTokens({ ...DEFAULT_CONFIG, fill: flavor.fill });
    assert.ok(
      tokens.contrast >= 4.5,
      `Expected ${flavor.id} contrast >= 4.5, got ${tokens.contrast} (label: ${tokens.label})`,
    );
    assert.ok(tokens.squishX > 1);
    assert.ok(tokens.squishY < 1);
  }
});

test('deriveFlavorTokens triggers warnings on extreme wobble and low translucency', () => {
  const tokens = deriveFlavorTokens({
    ...DEFAULT_CONFIG,
    wobble: 150,
    translucency: 40,
  });
  assert.ok(tokens.warnings.includes(WARNING_MESSAGES.extremeWobble));
  assert.ok(tokens.warnings.includes(WARNING_MESSAGES.veryClear));
});

test('generateCodeExports emits valid cssVars, vanillaCss, tailwindTheme, and json with --jelly-boing', () => {
  const out = generateCodeExports({
    fill: '#0b7df0',
    secondary: '#6b63ff',
    radius: 26,
    gloss: 42,
    translucency: 82,
    wobble: 120,
    speed: 'wobbly',
  });

  assert.match(out.cssVars, /--jelly-primary:\s*#0b7df0;/);
  assert.match(out.cssVars, /--jelly-radius:\s*26px;/);
  assert.match(out.cssVars, /--jelly-boing:\s*linear\(/);
  assert.match(out.vanillaCss, /\.jelly-button\s*\{/);
  assert.match(out.vanillaCss, /var\(--jelly-boing\)/);
  assert.match(out.tailwindTheme, /Bagel Fat One/);

  const parsed = JSON.parse(out.json);
  assert.equal(parsed.flavor.fill, '#0b7df0');
  assert.equal(parsed.motion.preset, 'wobbly');
  assert.equal(parsed.material.radiusPx, 26);
});
