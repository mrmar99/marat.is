import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { slugFromPath } from './routes';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialSlug={slugFromPath(window.location.pathname)} />
  </StrictMode>
);

// The production build ships prerendered markup; the dev server serves an empty root.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
