import type { ReactNode } from 'react';

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className ? `external ${className}` : 'external'} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
