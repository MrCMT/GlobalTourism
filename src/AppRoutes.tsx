import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AuthPage } from './pages/auth/AuthPage';
import { IntelligenceHubPage } from './pages/intelligence/IntelligenceHubPage';
import { SpeciesPage } from './pages/intelligence/SpeciesPage';
import { CyclePage } from './pages/intelligence/CyclePage';
import { HabitatsThreatsPage } from './pages/intelligence/HabitatsThreatsPage';
import { EvidencePage } from './pages/intelligence/EvidencePage';
import { BulletinsPage } from './pages/intelligence/BulletinsPage';
import { ObservationsPage } from './pages/observations/ObservationsPage';
import { SubmitObservationPage } from './pages/observations/SubmitObservationPage';
import { MyObservationsPage } from './pages/observations/MyObservationsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const PLACEHOLDER_PAGES = [
  { path: '/ecosystem', title: 'The Serengeti–Mara Ecosystem', eyebrow: 'The Ecosystem', description: 'One connected landscape spanning two countries: short-grass plains, river crossings, woodlands and the Maasai Mara at its northern reach — and why its wholeness is the migration&apos;s survival.' },
  { path: '/conservation', title: 'Conservation', eyebrow: 'Conservation', description: 'Why the migration matters, what threatens it, and the corridors, habitats and community partnerships that protect it — built on existing evidence records, never unsupported claims.' },
  { path: '/experiences', title: 'Experiences & Responsible Tourism', eyebrow: 'Experiences', description: 'Well-managed wildlife viewing, community-led tourism and educational visits — with honest verification status and no invented prices, ratings or endorsements.' },
  { path: '/communities', title: 'Culture & Communities', eyebrow: 'Communities', description: 'The Maasai heritage, pastoral livelihoods and community conservation connected to the migration landscape — represented respectfully and accurately.' },
  { path: '/learn', title: 'Learning Centre', eyebrow: 'Learn', description: 'Articles, learning modules, species explainers and research references for students, teachers, guides and curious minds worldwide.' },
  { path: '/stories', title: 'Stories & Media', eyebrow: 'Stories & Media', description: 'Wildlife photography, documentary material, research stories, community stories and campaign updates — published only with appropriate rights.' },
  { path: '/participate', title: 'Participate', eyebrow: 'Participate', description: 'Report wildlife observations, contribute expertise, teach, research, volunteer or partner. The campaign is built by many hands.' },
  { path: '/about', title: 'About the 2027 Campaign', eyebrow: 'About the Campaign', description: 'The national ambition, ecological foundation and independent institutional model of the 2027 inaugural campaign — clearly labelled planning information, no invented approvals.' },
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

                <Route path="/intelligence" element={<IntelligenceHubPage />} />
                <Route path="/intelligence/species" element={<SpeciesPage />} />
                <Route path="/intelligence/cycle" element={<CyclePage />} />
                <Route path="/intelligence/habitats-threats" element={<HabitatsThreatsPage />} />
                <Route path="/intelligence/evidence" element={<EvidencePage />} />
                <Route path="/intelligence/bulletins" element={<BulletinsPage />} />

                <Route path="/observations" element={<ObservationsPage />} />
                <Route path="/participate/observe" element={<SubmitObservationPage />} />
                <Route path="/participate/my-observations" element={<MyObservationsPage />} />

                <Route path="/auth/sign-in" element={<AuthPage initialMode="signin" />} />
                <Route path="/auth/sign-up" element={<AuthPage initialMode="signup" />} />

                {PLACEHOLDER_PAGES.map((p) => (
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
