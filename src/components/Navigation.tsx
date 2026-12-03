import { slugs, type Page, type Slug } from '../routes';
import { SectionLink } from './SectionLink';

export function Navigation({ current, onNavigate }: { current: Page; onNavigate: (to: Slug) => void }) {
  return (
    <nav className="nav" aria-label="Sections">
      {slugs.map((slug) => (
        <SectionLink
          key={slug}
          to={slug}
          from={current}
          onNavigate={onNavigate}
          data-nav={slug}
          aria-current={slug === current ? 'page' : undefined}
        >
          {slug}
        </SectionLink>
      ))}
    </nav>
  );
}
