import type { ComponentType } from 'react';
import { Layout } from './components/Layout';
import { BuildingPage } from './pages/BuildingPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useRouter } from './router';
import { NOT_FOUND, type Page, type Slug } from './routes';
import { useScrollNavigation } from './useScrollNavigation';
import './styles.css';

const sections: Record<Slug, ComponentType> = {
  developer: DeveloperPage,
  building: BuildingPage,
};

export function App({ initialPage }: { initialPage: Page }) {
  const { page, navigate, navigated } = useRouter(initialPage);
  useScrollNavigation(page, navigate);
  const Section = page === NOT_FOUND ? null : sections[page];

  return (
    <Layout page={page} onNavigate={navigate} reveal={navigated}>
      {Section ? <Section /> : <NotFoundPage onNavigate={navigate} />}
    </Layout>
  );
}
