import type { ComponentType } from 'react';
import { Layout } from './components/Layout';
import { BuildingPage } from './pages/BuildingPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { useRouter } from './router';
import type { Slug } from './routes';
import { useScrollNavigation } from './useScrollNavigation';
import './styles.css';

const pages: Record<Slug, ComponentType> = {
  developer: DeveloperPage,
  building: BuildingPage,
};

export function App({ initialSlug }: { initialSlug: Slug }) {
  const { slug, navigate, navigated } = useRouter(initialSlug);
  useScrollNavigation(slug, navigate);
  const Page = pages[slug];

  return (
    <Layout page={slug} onNavigate={navigate} reveal={navigated}>
      <Page />
    </Layout>
  );
}
