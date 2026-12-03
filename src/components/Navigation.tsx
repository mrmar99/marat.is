import type { MouseEvent } from 'react';
import { hrefFor, slugs, type Slug } from '../routes';

export function Navigation({ current, onNavigate }: { current: Slug; onNavigate: (to: Slug) => void }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, slug: Slug) => {
    // Leave new-tab, new-window and download clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(slug);
  };

  return (
    <nav className="nav" aria-label="Sections">
      {slugs.map((slug) => (
        <a
          key={slug}
          href={hrefFor(slug)}
          data-nav={slug}
          aria-current={slug === current ? 'page' : undefined}
          onClick={(event) => handleClick(event, slug)}
        >
          {slug}
        </a>
      ))}
    </nav>
  );
}
