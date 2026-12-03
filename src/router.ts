import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from './site';
import { hrefFor, pageFromPath, type Page, type Slug } from './routes';

/**
 * Minimal History API router. Every section is also a real prerendered page,
 * so direct visits and refreshes work without it.
 */
export function useRouter(initial: Page) {
  const [slug, setSlug] = useState<Page>(initial);
  // False until the first in-page navigation, so the prerendered page does not animate on load.
  const [navigated, setNavigated] = useState(false);
  const current = useRef(slug);
  current.current = slug;

  useEffect(() => {
    const onPopState = () => {
      setSlug(pageFromPath(window.location.pathname));
      setNavigated(true);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = `${site.domain}/${slug}`;
  }, [slug]);

  const navigate = useCallback((to: Slug) => {
    if (to === current.current) return;
    window.history.pushState(null, '', hrefFor(to, current.current));
    window.scrollTo(0, 0);
    setSlug(to);
    setNavigated(true);
  }, []);

  return { page: slug, navigate, navigated };
}
