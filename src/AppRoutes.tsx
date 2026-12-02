import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { NotFoundPage } from './pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const INTELLIGENCE_PAGES = [
  { path: '/intelligence', title: 'Migration Intelligence Centre', eyebrow: 'Migration Intelligence', description: 'Species profiles, the migration cycle, habitats and threats, sourced population estimates, the scientific evidence library and published bulletins — every item labelled with its status and source.' },
  { path: '/intelligence/species', title: 'Species Intelligence', eyebrow: 'Migration Intelligence', description: 'The migratory wildlife of the Serengeti–Mara ecosystem — common and scientific names, ecological significance and migration behaviour, each with source attribution.' },
  { path: '/intelligence/cycle', title: 'The Migration Cycle', eyebrow: 'Migration Intelligence', description: 'The five phases of the annual cycle, with an honest explanation of how rainfall and grazing shape a journey that never follows a guaranteed timetable.' },
  { path: '/intelligence/habitats-threats', title: 'Habitats & Threats', eyebrow: 'Migration Intelligence', description: 'The habitat nodes that sustain the migration and the threat intelligence — with evidence, relevance and implications — that shapes its future.' },
  { path: '/intelligence/evidence', title: 'Evidence Library', eyebrow: 'Migration Intelligence', description: 'Research and evidence records with source organisation, publication date, category, geographical scope and verification status.' },
  { path: '/intelligence/bulletins', title: 'Intelligence Bulletins', eyebrow: 'Migration Intelligence', description: 'Published bulletins only — clearly distinguishing verified information, historical information and developing research.' },
];

export function AppRoutes() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/explore" element={<ExplorePage />} />
                {INTELLIGENCE_PAGES.map((p) => (
                  <Route
                    key={p.path}
                    path={p.path}
                    element={
                      <PlaceholderPage title={p.title} eyebrow={p.eyebrow} description={p.description} />
                    }
                  />
                ))}
                {[
                  { path: '/ecosystem', title: 'The Serengeti–Mara Ecosystem', eyebrow: 'The Ecosystem', description: 'One connected landscape spanning two countries: short-grass plains, river crossings, woodlands and the Maasai Mara at its northern reach — and why its wholeness is the migration&apos;s survival.' },
                  { path: '/conservation', title: 'Conservation', eyebrow: 'Conservation', description: 'Why the migration matters, what threatens it, and the corridors, habitats and community partnerships that protect it — built on existing evidence records, never unsupported claims.' },
                  { path: '/experiences', title: 'Experiences & Responsible Tourism', eyebrow: 'Experiences', description: 'Well-managed wildlife viewing, community-led tourism and educational visits — with honest verification status and no invented prices, ratings or endorsements.' },
                  { path: '/communities', title: 'Culture & Communities', eyebrow: 'Communities', description: 'The Maasai heritage, pastoral livelihoods and community conservation connected to the migration landscape — represented respectfully and accurately.' },
                  { path: '/learn', title: 'Learning Centre', eyebrow: 'Learn', description: 'Articles, learning modules, species explainers and research references for students, teachers, guides and curious minds worldwide.' },
                  { path: '/stories', title: 'Stories & Media', eyebrow: 'Stories & Media', description: 'Wildlife photography, documentary material, research stories, community stories and campaign updates — published only with appropriate rights.' },
                  { path: '/participate', title: 'Participate', eyebrow: 'Participate', description: 'Report wildlife observations, contribute expertise, teach, research, volunteer or partner. The campaign is built by many hands.' },
                  { path: '/about', title: 'About the 2027 Campaign', eyebrow: 'About the Campaign', description: 'The national ambition, ecological foundation and independent institutional model of the 2027 inaugural campaign — clearly labelled planning information, no invented approvals.' },
                  { path: '/participate/observe', title: 'Submit a Wildlife Observation', eyebrow: 'Participate', description: 'Share what you saw — species, date, region and description. Authenticated submissions enter a review process, and only verified observations appear publicly.' },
                ].map((p) => (
                  <Route
                    key={p.path}
                    path={p.path}
                    element={
                      <PlaceholderPage title={p.title} eyebrow={p.eyebrow} description={p.description} />
                    }
                  />
                ))}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
