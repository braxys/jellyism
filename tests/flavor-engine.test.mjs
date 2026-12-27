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

test('exposes all 5 canonical Jellyism flavors', () => {
  assert.equal(FLAVOR_LIST.length, 5);
  assert.deepEqual(
    Object.keys(FLAVORS).sort(),
    ['blueberry', 'grape', 'matcha', 'peach', 'strawberry'],
  );
  for (const flavor of FLAVOR_LIST) {
    assert.match(flavor.fill, /^#[0-9a-f]{6}$/i);
    assert.ok(flavor.emoji.length > 0);
    assert.ok(flavor.name.length > 0);
  }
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
  assert.equal(contrastRatio('#ff4d94', '#ff4d94'), 1);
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

test('generateCodeExports emits valid cssVars, vanillaCss, tailwindTheme, and json', () => {
  const out = generateCodeExports({
    fill: '#3b9eff',
    secondary: '#7c6bff',
    radius: 26,
    gloss: 90,
    translucency: 80,
    wobble: 120,
    speed: 'wobbly',
  });

  assert.match(out.cssVars, /--jelly-primary:\s*#3b9eff;/);
  assert.match(out.cssVars, /--jelly-radius:\s*26px;/);
  assert.match(out.vanillaCss, /\.jelly-button\s*\{/);
  assert.match(out.vanillaCss, /@keyframes jelly-jiggle/);
  assert.match(out.tailwindTheme, /@theme\s*\{/);

  const parsed = JSON.parse(out.json);
  assert.equal(parsed.flavor.fill, '#3b9eff');
  assert.equal(parsed.motion.preset, 'wobbly');
  assert.equal(parsed.material.radiusPx, 26);
});
