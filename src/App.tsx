import { Layout } from './components/Layout';
import { DeveloperPage } from './pages/DeveloperPage';
import './styles.css';

export function App() {
  return (
    <Layout page="developer">
      <DeveloperPage />
    </Layout>
  );
}
