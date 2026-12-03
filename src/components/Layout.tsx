import type { ReactNode } from 'react';
import { AddressHeading } from './AddressHeading';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Layout({ page, children }: { page: string; children: ReactNode }) {
  return (
    <div className="container">
      <AddressHeading page={page} />
      <main>{children}</main>
      <footer>
        <span>© {__BUILD_YEAR__}</span>
        <ThemeSwitcher />
      </footer>
    </div>
  );
}
