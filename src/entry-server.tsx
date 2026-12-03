import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Slug } from './routes';

export { routes } from './routes';
export { site } from './site';

export function render(slug: Slug) {
  return renderToString(
    <StrictMode>
      <App initialSlug={slug} />
    </StrictMode>,
  );
}
