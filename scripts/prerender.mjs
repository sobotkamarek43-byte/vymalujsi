import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { render, routes } from '../.server/entry-server.js';

const dist = resolve('dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const origin = process.env.PUBLIC_SITE_URL ? new URL(process.env.PUBLIC_SITE_URL) : null;
if (origin && (origin.protocol !== 'https:' || origin.pathname !== '/')) throw new Error('PUBLIC_SITE_URL musí být skutečná kořenová HTTPS adresa webu.');

for (const path of [...routes, '/404/']) {
  const { html, title, description } = render(path);
  const url = origin ? new URL(path, origin).href : null;
  const indexed = !!origin && path !== '/404/';
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Vymalujsi', inLanguage: 'cs-CZ', ...(origin ? { url: origin.href } : {}) }).replaceAll('<', '\\u003c');
  const head = `<title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <meta name="robots" content="${indexed ? 'index,follow' : 'noindex,follow'}" />
    <meta property="og:locale" content="cs_CZ" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:site_name" content="Vymalujsi" />
    ${url ? `<link rel="canonical" href="${escape(url)}" /><meta property="og:url" content="${escape(url)}" /><meta property="og:image" content="${new URL('/assets/images/chvile-pro-sebe.webp', origin).href}" />` : ''}
    <script type="application/ld+json">${schema}</script>`;
  const file = path === '/' ? 'index.html' : path === '/404/' ? '404.html' : `${path.slice(1)}index.html`;
  const destination = resolve(dist, file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, template.replace('<!--app-head-->', head).replace('<!--app-html-->', html));
}
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${new URL('/sitemap.xml', origin).href}\n` : '# Demonstrační verze používá v HTML noindex.\n'}`);
if (origin) await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((path) => `<url><loc>${escape(new URL(path, origin).href)}</loc></url>`).join('')}</urlset>`);
console.log(`Vygenerováno ${routes.length} statických stránek a 404. Indexace ${origin ? 'zapnuta pro ' + origin.origin : 'vypnuta pro ukázku bez veřejné domény'}.`);
