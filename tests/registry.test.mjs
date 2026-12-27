import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { FLAVOR_LIST } from '../src/utils/flavorEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicRegistryDir = path.join(rootDir, 'public', 'r');

const EXPECTED_SLUGS = [
  'button',
  'card',
  'badge',
  'input',
  'switch',
  'tabs',
  'slider',
  'dialog',
  'toast',
  'tooltip',
  'accordion',
  'progress',
];

const EXPECTED_CORE_TARGETS = [
  'lib/jellyism/flavor-engine.js',
  'lib/jellyism/jelly-sound.js',
  'lib/jellyism/jelly-context.jsx',
  'hooks/use-jelly-pop.js',
  'hooks/use-jelly-tilt.js',
  'components/ui/jelly-goo-filter.jsx',
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

test('build-registry emits valid root and public manifests with 18 items', () => {
  execFileSync(process.execPath, [path.join(rootDir, 'scripts', 'build-registry.mjs')], {
    cwd: rootDir,
    stdio: 'pipe',
  });

  const rootManifest = readJson(path.join(rootDir, 'registry.json'));
  const publicManifest = readJson(path.join(publicRegistryDir, 'registry.json'));

  assert.equal(rootManifest.$schema, 'https://ui.shadcn.com/schema/registry.json');
  assert.equal(rootManifest.name, 'jellyism');
  assert.equal(rootManifest.items.length, 18);
  assert.deepEqual(publicManifest, rootManifest);
});

test('emits all 5 flavor style JSON files with tokens, dark mode, and jelly CSS', () => {
  for (const flavor of FLAVOR_LIST) {
    const item = readJson(path.join(publicRegistryDir, 'styling', `${flavor.id}.json`));
    assert.equal(item.$schema, 'https://ui.shadcn.com/schema/registry-item.json');
    assert.equal(item.name, `jellyism-${flavor.id}`);
    assert.equal(item.type, 'registry:style');
    assert.equal(item.cssVars.light['jelly-primary'], flavor.fill);
    assert.equal(item.cssVars.dark.canvas, flavor.darkCanvas);
    assert.ok(item.css['.jelly-surface'], `Missing .jelly-surface in ${flavor.id}`);
    assert.ok(item.registryDependencies.some((d) => d.endsWith('/r/jelly-core.json')));
    assert.ok(item.registryDependencies.some((d) => d.endsWith('/r/button.json')));
  }
});

test('jelly-core includes all 6 core files with rewritten imports', () => {
  const core = readJson(path.join(publicRegistryDir, 'jelly-core.json'));
  assert.equal(core.name, 'jelly-core');
  assert.equal(core.type, 'registry:lib');
  assert.deepEqual(
    core.files.map((f) => f.target),
    EXPECTED_CORE_TARGETS,
  );
  for (const file of core.files) {
    assert.ok(file.content.length > 0, `Empty content for ${file.target}`);
    assert.equal(
      /from\s+['"]\.\.\//.test(file.content),
      false,
      `Leftover relative import in ${file.target}`,
    );
  }
});

test('all 12 component registry items have valid content, rewritten imports, and accurate deps', () => {
  for (const slug of EXPECTED_SLUGS) {
    const item = readJson(path.join(publicRegistryDir, `${slug}.json`));
    assert.equal(item.$schema, 'https://ui.shadcn.com/schema/registry-item.json');
    assert.equal(item.name, slug);
    assert.equal(item.type, 'registry:ui');
    assert.equal(item.files.length, 1);

    const content = item.files[0].content;
    assert.ok(content.length > 50, `Unexpectedly short content for ${slug}`);
    assert.equal(
      /from\s+['"]\.\.\//.test(content),
      false,
      `Leftover relative import in ${slug}.json`,
    );

    const importsLucide = /from\s+['"]lucide-react['"]/.test(content);
    assert.equal(
      item.dependencies.includes('lucide-react'),
      importsLucide,
      `lucide-react dependency mismatch for ${slug}.json`,
    );
  }
});
