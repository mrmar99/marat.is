import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { hrefFor, type Page, type Slug } from '../routes';

type SectionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  to: Slug;
  /** The page the link is shown on. */
  from: Page;
  onNavigate: (to: Slug) => void;
  children: ReactNode;
};

/** A real link to a section that switches in place, with the route transition, on a plain click. */
export function SectionLink({ to, from, onNavigate, children, ...rest }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab, new-window and download clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <a {...rest} href={hrefFor(to, from)} onClick={handleClick}>
      {children}
    </a>
  );
}
