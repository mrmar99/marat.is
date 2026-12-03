import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { NOT_FOUND, pageFromPath } from './routes';

const container = document.getElementById('root')!;
// 404.html is served at any unknown address and marks itself, so the path is not consulted.
const initialPage = container.dataset.page === NOT_FOUND ? NOT_FOUND : pageFromPath(window.location.pathname);
const app = (
  <StrictMode>
    <App initialPage={initialPage} />
  </StrictMode>
);

// The production build ships prerendered markup; the dev server serves an empty root.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
