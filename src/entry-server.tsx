import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Page } from './routes';

export { NOT_FOUND, routes } from './routes';
export { site } from './site';

export function render(page: Page) {
  return renderToString(
    <StrictMode>
      <App initialPage={page} />
    </StrictMode>,
  );
}
