// Injects server-rendered markup into the built page, so /developer/ is real static HTML.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const PLACEHOLDER = '<!--app-->';
const pagePath = resolve('dist/developer/index.html');

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const template = await readFile(pagePath, 'utf8');

if (!template.includes(PLACEHOLDER)) {
  throw new Error(`Placeholder ${PLACEHOLDER} not found in ${pagePath}`);
}

await writeFile(pagePath, template.replace(PLACEHOLDER, render()));
await rm('dist-ssr', { recursive: true, force: true });
console.log('Prerendered developer/index.html');
