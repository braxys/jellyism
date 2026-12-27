import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_ROUTES, SITE_META, buildJsonLd, getSiteUrl } from '../src/utils/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function replaceTag(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`prerender-seo: could not locate ${label} in dist/index.html`);
  }
  return html.replace(regex, replacement);
}

function renderNoscript(route) {
  return `<!-- JELLYISM_NOSCRIPT_START -->
    <noscript>
      <main style="max-width:720px;margin:48px auto;padding:0 24px;font-family:system-ui,sans-serif;line-height:1.6;">
        <h1>${escapeHtml(route.heading)}</h1>
        <p>${escapeHtml(route.summary)}</p>
        <nav aria-label="Documentation links">
          <a href="/">Home</a> ·
          <a href="/docs">Introduction</a> ·
          <a href="/docs/components">All Components</a> ·
          <a href="/docs/effects">Effects Lab</a> ·
          <a href="/docs/flavors">Flavor Customizer</a> ·
          <a href="/docs/installation">Installation</a>
        </nav>
      </main>
    </noscript>
    <!-- JELLYISM_NOSCRIPT_END -->`;
}

function renderJsonLdBlock(route, siteUrl) {
  const schemas = buildJsonLd(route, siteUrl);
  const scripts = schemas
    .map((schema) => `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n');
  return `<!-- JELLYISM_JSONLD_START -->\n${scripts}\n    <!-- JELLYISM_JSONLD_END -->`;
}

function applyRouteSeo(template, route, siteUrl) {
  const canonicalUrl = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`;
  const ogImageUrl = `${siteUrl}${SITE_META.ogImagePath}`;
  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);

  let html = template;
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`, '<title>');
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descEsc}" />`,
    'meta description',
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    'canonical link',
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleEsc}" />`,
    'og:title',
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descEsc}" />`,
    'og:description',
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    'og:url',
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    'og:image',
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleEsc}" />`,
    'twitter:title',
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${descEsc}" />`,
    'twitter:description',
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    'twitter:image',
  );
  html = replaceTag(
    html,
    /<!-- JELLYISM_JSONLD_START -->[\s\S]*?<!-- JELLYISM_JSONLD_END -->/,
    renderJsonLdBlock(route, siteUrl),
    'JSON-LD block',
  );
  html = replaceTag(
    html,
    /<!-- JELLYISM_NOSCRIPT_START -->[\s\S]*?<!-- JELLYISM_NOSCRIPT_END -->/,
    renderNoscript(route),
    'noscript block',
  );
  return html;
}

function buildSitemapXml(siteUrl, today) {
  const urls = SEO_ROUTES.map((route) => {
    const loc = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`;
    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  throw new Error(`prerender-seo: ${templatePath} does not exist. Run vite build first.`);
}

const siteUrl = getSiteUrl();
const today = new Date().toISOString().slice(0, 10);
const template = fs.readFileSync(templatePath, 'utf8');

for (const route of SEO_ROUTES) {
  const outHtml = applyRouteSeo(template, route, siteUrl);
  if (route.path === '/') {
    fs.writeFileSync(templatePath, outHtml, 'utf8');
  } else {
    const targetDir = path.join(distDir, route.path.replace(/^\/+/, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), outHtml, 'utf8');
  }
}

const sitemapXml = buildSitemapXml(siteUrl, today);
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`prerender-seo: generated ${SEO_ROUTES.length} route HTML files, sitemap.xml, and robots.txt for ${siteUrl}`);
