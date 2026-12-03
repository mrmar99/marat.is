import type { ReactNode } from 'react';
import type { Page, Slug } from '../routes';
import { AddressHeading } from './AddressHeading';
import { Navigation } from './Navigation';
import { ThemeSwitcher } from './ThemeSwitcher';

type LayoutProps = {
  page: Page;
  onNavigate: (to: Slug) => void;
  /** Gently reveal the content; off for the initial prerendered page. */
  reveal: boolean;
  children: ReactNode;
};

export function Layout({ page, onNavigate, reveal, children }: LayoutProps) {
  return (
    <div className="container">
      <AddressHeading page={page} />
      <Navigation current={page} onNavigate={onNavigate} />
      {/* Keyed by page so the reveal animation restarts on every navigation. */}
      <main key={page} className={reveal ? 'reveal' : undefined}>
        {children}
      </main>
      <footer>
        <span>© {__BUILD_YEAR__}</span>
        <ThemeSwitcher />
      </footer>
    </div>
  );
}
