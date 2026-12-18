import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogueLinks, getPageMetadata, metaTags, SITE_URL, staticRoutes } from '../src/seo/pages.js';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const base = process.env.GITHUB_ACTIONS ? '/gamehub/' : '/';
const relativeUrl = (path) => path === '/' ? base : `${base}${path.slice(1)}/`;
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function pageMarkup(path, page) {
  const links = catalogueLinks(path);
  if (!links.length) {
    links.push({ title: 'Game catalogue', path: '/games' });
    if (path === '/') links.push({ title: '3D browser games', path: '/3d-browser-games' });
    if (page.game?.browserLaunchUrl && path.startsWith('/games/')) {
      links.unshift({ title: `Play ${page.game.shortTitle}`, path: `/play/${page.game.id}` });
    }
  }
  const list = links.map(({ title, path: target }) => `<li><a class="text-electric-cyan" href="${relativeUrl(target)}">${escape(title)}</a></li>`).join('\n');
  const head = [
    `<title>${escape(page.fullTitle)}</title>`,
    `<link rel="canonical" href="${escape(page.canonical)}">`,
    ...metaTags(page).map(([attribute, name, value]) => `<meta ${attribute}="${name}" content="${escape(value)}">`),
    ...page.structuredData.map((data) =>
      `<script type="application/ld+json" data-gamehub-ld>${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`),
  ].join('\n    ');
  const content = `<main class="max-w-7xl mx-auto px-5 py-28 text-hub-100">
    <nav aria-label="Primary" class="mb-8"><a href="${base}">GameHub</a></nav>
    <h1 class="font-display text-4xl font-bold">${escape(page.heading)}</h1>
    <p class="mt-4 max-w-2xl">${escape(page.description)}</p>
    <ul class="mt-6 grid gap-2 sm:grid-cols-2">${list}</ul>
  </main>`;
  return template.replace(/<title>[^<]*<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
}

const pages = staticRoutes.map((path) => ({ path, page: getPageMetadata(path) }));
await Promise.all(pages.map(async ({ path, page }) => {
  const directory = resolve(dist, `.${path}`);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, 'index.html'), pageMarkup(path, page));
}));
const sitemap = pages.filter(({ page }) => !page.noindex)
  .map(({ page }) => `  <url><loc>${escape(page.canonical)}</loc></url>`).join('\n');
await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log(`Generated ${pages.length} route documents and their sitemap.`);
