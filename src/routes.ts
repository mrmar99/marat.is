// Published sections, in menu order. Each slug continues the phrase "marat.is/…".
export const routes = [
  {
    slug: 'developer',
    description: 'Marat — fullstack developer working with NestJS and React.',
  },
  {
    slug: 'building',
    description: 'Projects Marat is building.',
  },
] as const;

export type Slug = (typeof routes)[number]['slug'];

export const slugs: readonly Slug[] = routes.map((route) => route.slug);

export function isSlug(value: string): value is Slug {
  return (slugs as readonly string[]).includes(value);
}

/** The 404 page: "marat.is/confused". Shown for any unknown address, never listed in the menu. */
export const NOT_FOUND = 'confused';

export type Page = Slug | typeof NOT_FOUND;

/** The page a URL path points at: its last folder if that is a section, otherwise the 404 page. */
export function pageFromPath(pathname: string): Page {
  const last = pathname.split('/').filter((segment) => segment && segment !== 'index.html').pop();
  return last && isSlug(last) ? last : NOT_FOUND;
}

/**
 * Sections are sibling folders, so a relative link works under any base path.
 * The 404 page is served at arbitrary addresses, so from there links start at the site root.
 */
export function hrefFor(slug: Slug, from: Page): string {
  return from === NOT_FOUND ? `/${slug}/` : `../${slug}/`;
}
