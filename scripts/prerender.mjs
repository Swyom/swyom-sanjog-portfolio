// Runs after `vite build` and SSR build:
// - Prerenders every indexable route (/, /about/, /projects/<id>/) with unique SEO head tags & JSON-LD
// - Prerenders a real custom 404.html page with noindex, follow
// - Preloads the hashed variable font file
// - Writes a clean, canonical dist/sitemap.xml matching the generated routes
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getAllIndexablePages,
  getNotFoundMeta,
  render,
  renderSeoHead,
} from '../node_modules/.cache/prerender/entry-server.js';

const BASE = '/swyom-sanjog-portfolio/';
const SITE_URL = 'https://swyom.github.io/swyom-sanjog-portfolio';
const LAST_MODIFIED = '2026-12-31';
const ROOT = '<div id="root"></div>';
const SEO_BLOCK = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
const dist = new URL('../dist/', import.meta.url);

const template = await readFile(new URL('index.html', dist), 'utf8');
if (!template.includes(ROOT)) throw new Error(`dist/index.html does not contain ${ROOT}`);
if (!SEO_BLOCK.test(template)) throw new Error('dist/index.html is missing SEO:START / SEO:END markers');

const font = (await readdir(new URL('assets/', dist))).find((name) => name.endsWith('.woff2'));
if (!font) throw new Error('No font file found in dist/assets');
const fontPreload = `<link rel="preload" as="font" type="font/woff2" href="${BASE}assets/${font}" crossorigin />`;

const buildPageHtml = (meta) => {
  const head = `${renderSeoHead(meta)}\n    ${fontPreload}`;
  const body = render(meta.route);
  return template
    .replace(SEO_BLOCK, () => head)
    .replace(ROOT, () => `<div id="root">${body}</div>`);
};

const writeRoute = async (relPath, html) => {
  const outUrl = new URL(relPath, dist);
  await mkdir(dirname(fileURLToPath(outUrl)), { recursive: true });
  await writeFile(outUrl, html);
};

const pages = getAllIndexablePages();
for (const page of pages) {
  const relFile = page.route === '/' ? 'index.html' : `${page.route.replace(/^\/+/, '')}index.html`;
  const html = buildPageHtml(page);
  await writeRoute(relFile, html);
  console.log(`Prerendered dist/${relFile} (${(html.length / 1024).toFixed(1)} kB)`);
}

// Custom 404 page served by GitHub Pages for unknown routes (noindex, follow).
const notFoundHtml = buildPageHtml(getNotFoundMeta());
await writeRoute('404.html', notFoundHtml);
console.log(`Prerendered dist/404.html (${(notFoundHtml.length / 1024).toFixed(1)} kB, noindex)`);

// Sitemap containing only valid, canonical, indexable URLs.
const xmlEscape = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const homeImages = [
  `${SITE_URL}/assets/images/portrait-880.webp`,
  `${SITE_URL}/assets/images/about-800.webp`,
  `${SITE_URL}/assets/og-image.jpg`,
];

const sitemapEntries = pages.map((page) => {
  const images =
    page.route === '/'
      ? homeImages
      : page.ogImage && page.ogImage !== `${SITE_URL}/assets/og-image.jpg`
        ? [page.ogImage]
        : [];
  const imageTags = images
    .map((img) => `    <image:image>\n      <image:loc>${xmlEscape(img)}</image:loc>\n    </image:image>`)
    .join('\n');
  const priority = page.route === '/' ? '1.0' : page.route === '/about/' ? '0.9' : '0.8';
  return [
    '  <url>',
    `    <loc>${xmlEscape(page.canonical)}</loc>`,
    `    <lastmod>${LAST_MODIFIED}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    `    <priority>${priority}</priority>`,
    ...(imageTags ? [imageTags] : []),
    '  </url>',
  ].join('\n');
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries.join('\n')}
</urlset>
`;

await writeRoute('sitemap.xml', sitemapXml);
console.log(`Generated dist/sitemap.xml (${pages.length} canonical URLs)`);
