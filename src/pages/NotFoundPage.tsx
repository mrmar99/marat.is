import { SectionLink } from '../components/SectionLink';
import { NOT_FOUND, slugs, type Slug } from '../routes';
import { site } from '../site';

const home = slugs[0];

export function NotFoundPage({ onNavigate }: { onNavigate: (to: Slug) => void }) {
  return (
    <>
      <p className="intro">I can't find this page.</p>
      <p className="description">The address may be mistyped, or the page has moved.</p>
      <SectionLink className="external home-link" to={home} from={NOT_FOUND} onNavigate={onNavigate}>
        <span className="arrow" aria-hidden="true">
          ←
        </span>
        <span>
          Back to {site.domain}/{home}
        </span>
      </SectionLink>
    </>
  );
}
