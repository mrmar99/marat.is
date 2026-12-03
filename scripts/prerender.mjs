// Turns every built section page into real static HTML: server-rendered markup,
// its own title, description and canonical URL.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const PLACEHOLDER = '<!--app-->';
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const { render, routes, site } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

for (const { slug, description } of routes) {
  const pagePath = resolve('dist', slug, 'index.html');
  const template = await readFile(pagePath, 'utf8');
  if (!template.includes(PLACEHOLDER)) {
    throw new Error(`Placeholder ${PLACEHOLDER} not found in ${pagePath}`);
  }

  const head = [
    `<title>${escapeHtml(`${site.domain}/${slug}`)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="https://${site.domain}/${slug}/">`,
  ].join('\n');

  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `${head}\n</head>`)
    .replace(PLACEHOLDER, () => render(slug));

  await writeFile(pagePath, html);
  console.log(`Prerendered ${slug}/index.html`);
}

await rm('dist-ssr', { recursive: true, force: true });
