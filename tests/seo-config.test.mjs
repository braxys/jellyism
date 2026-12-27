import assert from 'node:assert/strict';
import test from 'node:test';
import { FLAT_DOCS_NAV } from '../src/data/docsNav.js';
import {
  DEFAULT_SITE_URL,
  SEO_ROUTES,
  buildJsonLd,
  getRouteSeo,
} from '../src/utils/seoConfig.js';

test('SEO_ROUTES covers home and every route in DOCS_NAV', () => {
  const seoPaths = new Set(SEO_ROUTES.map((r) => r.path));
  assert.ok(seoPaths.has('/'), 'Missing / route');
  for (const navItem of FLAT_DOCS_NAV) {
    assert.ok(seoPaths.has(navItem.to), `Missing SEO route for ${navItem.to}`);
  }
  assert.equal(SEO_ROUTES.length, 19);
});

test('every SEO route has a unique concise title and description', () => {
  const titles = new Set();
  const descriptions = new Set();

  for (const route of SEO_ROUTES) {
    assert.ok(route.title.length > 15 && route.title.length <= 72, `Bad title length for ${route.path}: ${route.title.length}`);
    assert.ok(
      route.description.length >= 60 && route.description.length <= 170,
      `Bad description length for ${route.path}: ${route.description.length}`,
    );
    assert.equal(titles.has(route.title), false, `Duplicate title: ${route.title}`);
    assert.equal(descriptions.has(route.description), false, `Duplicate description: ${route.description}`);
    titles.add(route.title);
    descriptions.add(route.description);
  }
});

test('getRouteSeo normalizes trailing slashes and falls back to home', () => {
  assert.equal(getRouteSeo('/docs/flavors/').path, '/docs/flavors');
  assert.equal(getRouteSeo('/unknown-page').path, '/');
});

test('buildJsonLd produces valid Schema.org data for home and docs pages', () => {
  const homeSchemas = buildJsonLd(getRouteSeo('/'), DEFAULT_SITE_URL);
  assert.equal(homeSchemas.length, 3);
  assert.deepEqual(
    homeSchemas.map((s) => s['@type']),
    ['WebSite', 'SoftwareSourceCode', 'FAQPage'],
  );
  for (const s of homeSchemas) {
    assert.equal(s['@context'], 'https://schema.org');
  }

  const docSchemas = buildJsonLd(getRouteSeo('/docs/components/button'), DEFAULT_SITE_URL);
  assert.deepEqual(
    docSchemas.map((s) => s['@type']),
    ['TechArticle', 'BreadcrumbList'],
  );
  assert.equal(docSchemas[1].itemListElement.length, 4);
});
