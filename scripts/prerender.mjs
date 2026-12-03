// Turns every built page into real static HTML: server-rendered markup and its own
// title, description and canonical URL — plus 404.html for unknown addresses.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const PLACEHOLDER = '<!--app-->';
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const { render, routes, site, NOT_FOUND } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

async function prerender(file, page, head, transform = (html) => html) {
  const pagePath = resolve('dist', file);
  const template = await readFile(pagePath, 'utf8');
  if (!template.includes(PLACEHOLDER)) {
    throw new Error(`Placeholder ${PLACEHOLDER} not found in ${pagePath}`);
  }

  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="(description|robots)"[^>]*>\s*/g, '')
    .replace('</head>', `${[`<title>${escapeHtml(`${site.domain}/${page}`)}</title>`, ...head].join('\n')}\n</head>`)
    .replace(PLACEHOLDER, () => render(page));

  await writeFile(pagePath, transform(html));
  console.log(`Prerendered ${file}`);
}

for (const { slug, description } of routes) {
  await prerender(`${slug}/index.html`, slug, [
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="https://${site.domain}/${slug}/">`,
  ]);
}

// The host serves 404.html at any unknown address, at any depth, so its asset URLs
// must start at the site root instead of being relative.
await prerender('404.html', NOT_FOUND, ['<meta name="robots" content="noindex">'], (html) =>
  html.replace(/\b(src|href)="\.\//g, '$1="/'),
);

await rm('dist-ssr', { recursive: true, force: true });
