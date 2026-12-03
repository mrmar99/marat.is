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

/** The section a URL path points at; unknown paths fall back to the first section. */
export function slugFromPath(pathname: string): Slug {
  const segments = pathname.split('/').filter(Boolean).reverse();
  return segments.find(isSlug) ?? slugs[0];
}

/** Sections are sibling folders, so a relative link works under any base path. */
export function hrefFor(slug: Slug): string {
  return `../${slug}/`;
}
