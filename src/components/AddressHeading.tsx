import { site } from '../site';

export function AddressHeading({ page }: { page: string }) {
  return (
    <header>
      <h1 className="address">
        <span className="domain">{site.domain}</span>
        <span className="slash">/</span>
        <span className="page">{page}</span>
        <span className="cursor" aria-hidden="true" />
      </h1>
    </header>
  );
}
