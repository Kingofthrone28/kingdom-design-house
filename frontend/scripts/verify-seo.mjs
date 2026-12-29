// Read-only HTML/HTTP audit. Never submits inquiries or calls external business APIs.
// Run after npm run build. Optional: SEO_PREVIEW_URL=http://localhost:3100 node scripts/verify-seo.mjs
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFile(path.join(root, file), 'utf8');
const origin = JSON.parse(await read('data/site/origin.json'));
const publication = JSON.parse(await read('data/site/publication.json'));
const routes = publication.filter(p => p.published && p.indexable && !p.redirect).map(p => p.path);
const decode = text => text.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1], decode(m[2])]));
const failures = [], warnings = [], pages = [], http = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const htmlByRoute = new Map();
const titles = new Map(), descriptions = new Map();
for (const route of routes) {
  htmlByRoute.set(route, await read(`.next/server/pages/${route === '/' ? 'index' : route.slice(1, -1)}.html`));
}
for (const [route, html] of htmlByRoute) {
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(m => attrs(m[0]));
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(m => attrs(m[0]));
  const titleMatches = [...html.matchAll(/<title>(.*?)<\/title>/gs)];
  const title = decode(titleMatches[0]?.[1] || '');
  const descriptionTags = meta.filter(m => m.name === 'description');
  const description = descriptionTags[0]?.content;
  const canonicals = links.filter(l => l.rel === 'canonical');
  check(titleMatches.length === 1 && title.includes('Kingdom Design House'), `${route}: missing/duplicate title or brand`);
  check(descriptionTags.length === 1 && description, `${route}: missing/duplicate description`);
  check(canonicals.length === 1 && canonicals[0].href === origin + route, `${route}: canonical mismatch`);
  check(meta.some(m => m.name === 'robots' && m.content === 'index,follow'), `${route}: index directive missing`);
  check(!/\| KDH \| Kingdom Design House/.test(title), `${route}: duplicated brand suffix`);
  for (const [value, seen, label] of [[title, titles, 'title'], [description, descriptions, 'description']]) {
    check(!seen.has(value), `${route}: duplicate ${label} with ${seen.get(value)}`); seen.set(value, route);
  }
  const h1 = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map(m => decode(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()));
  check(h1.length === 1, `${route}: expected one H1`);
  const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  check(graphs.length === 1, `${route}: expected one JSON-LD graph`);
  for (const graph of graphs) {
    check(graph['@context'] === 'https://schema.org', `${route}: JSON-LD context mismatch`);
    check(graph['@graph']?.some(n => n['@type'] === 'WebPage' && n.url === origin + route), `${route}: WebPage identity mismatch`);
    check(!JSON.stringify(graph).includes('linkedin.com/in/paul-solomon'), `${route}: personal profile used as organization identity`);
  }
  for (const match of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attrs(match[0]).href;
    if (!href || (!href.startsWith('/') && !href.startsWith('#')) || href.startsWith('//')) continue;
    const url = new URL(href, origin + route);
    if (/\.[a-z0-9]+$/i.test(url.pathname)) {
      try { await access(path.join(root, 'public', decodeURIComponent(url.pathname))); } catch { failures.push(`${route}: missing linked asset ${url.pathname}`); }
      continue;
    }
    check(routes.includes(url.pathname), `${route}: internal link not published: ${url.pathname}`);
    if (url.hash && htmlByRoute.has(url.pathname)) {
      const id = decodeURIComponent(url.hash.slice(1));
      check(htmlByRoute.get(url.pathname).includes(`id="${id}"`), `${route}: missing anchor ${href}`);
    }
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const image = attrs(match[0]);
    check(Object.hasOwn(image, 'alt'), `${route}: image without alt attribute`);
    if (image.src?.startsWith('/images/')) {
      try { await access(path.join(root, 'public', image.src)); } catch { failures.push(`${route}: missing image ${image.src}`); }
    }
  }
  if (route === '/case-studies/northwell/') check(!/5×|42%|92%|750\+/.test(html), `${route}: unsupported outcome claim`);
  if (route === '/pricing/') {
    for (const price of ['$2,500', '$5,500', '$4,000', '$8,000', '$150', '$800']) check(html.includes(price), `${route}: missing setup/support price ${price}`);
  }
  pages.push({ route, title, description, canonical: canonicals[0]?.href, h1, jsonLdGraphs: graphs.length });
}
const sitemap = await read('public/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => decode(m[1]));
check(JSON.stringify(urls.sort()) === JSON.stringify(routes.map(r => origin + r).sort()), 'Sitemap and published canonicals differ');
check(!/<lastmod>/.test(sitemap), 'Sitemap contains unverified modification dates');
const preview = process.env.SEO_PREVIEW_URL;
if (preview) {
  for (const route of [...routes, '/web-group', '/case-studies/northwell-concept/', '/ai-group/solutions/crm-automation/', '/seo-audit-missing-page/', '/mock-drafts/web-development/']) {
    const res = await fetch(new URL(route, preview), { redirect: 'manual' });
    const row = { route, status: res.status, location: res.headers.get('location') };
    http.push(row);
    if (routes.includes(route)) check(res.status === 200, `${route}: HTTP ${res.status}`);
    else if (route === '/web-group') check(res.status === 308 && row.location === '/web-group/', 'Trailing slash redirect mismatch');
    else if (route === '/case-studies/northwell-concept/') check(res.status === 308 && row.location === '/case-studies/northwell/', 'Legacy redirect mismatch');
    else if (route.startsWith('/mock-drafts/')) check(res.status === 404 || (await res.text()).includes('noindex'), 'Draft is indexable');
    else check(res.status === 404, `${route}: expected 404`);
  }
}
const report = { checkedAt: new Date().toISOString(), eligibleRoutes: routes.length, failures, warnings, pages, http, limits: ['HTML/schema assertions are not Google rich-result eligibility or indexing verification.', 'No field performance, browser layout, keyboard, SMTP, CRM or live chat delivery is validated by this script.'] };
const output = path.join(root, '../docs/seo');
await mkdir(output, { recursive: true });
await writeFile(path.join(output, 'validation.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ eligibleRoutes: routes.length, httpChecks: http.length, failures, warnings }, null, 2));
if (failures.length) process.exitCode = 1;
