// Runs after `vite build`: writes the rendered app into dist/index.html so the page
// is readable before (and without) JavaScript, and preloads the hashed font file.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.cache/prerender/entry-server.js';

const BASE = '/swyom-sanjog-portfolio/';
const ROOT = '<div id="root"></div>';
const dist = new URL('../dist/', import.meta.url);

let html = await readFile(new URL('index.html', dist), 'utf8');
if (!html.includes(ROOT)) throw new Error(`dist/index.html does not contain ${ROOT}`);

const font = (await readdir(new URL('assets/', dist))).find((name) => name.endsWith('.woff2'));
if (!font) throw new Error('No font file found in dist/assets');

html = html
  .replace('</title>', `</title>\n    <link rel="preload" as="font" type="font/woff2" href="${BASE}assets/${font}" crossorigin />`)
  .replace(ROOT, () => `<div id="root">${render()}</div>`);

await writeFile(new URL('index.html', dist), html);
// GitHub Pages serves 404.html for unknown paths; keep the portfolio visible while preventing soft-404 indexing.
const notFoundHtml = html.replace(
  'content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"',
  'content="noindex, follow"'
);
await writeFile(new URL('404.html', dist), notFoundHtml);
console.log(`Prerendered dist/index.html (${(html.length / 1024).toFixed(1)} kB) and dist/404.html (noindex)`);
