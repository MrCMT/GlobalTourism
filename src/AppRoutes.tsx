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
  { path: '/experience', title: 'The Great Experience', eyebrow: 'The Experience', description: 'The full three-day programme — what happens across Friday, Saturday and Sunday, and how to be part of it.' },
  { path: '/migration', title: 'The Great Migration', eyebrow: 'The Migration', description: 'The wildebeest migration through the Serengeti–Mara ecosystem: the cycle, the species, the river crossings and the science behind the spectacle.' },
  { path: '/discover', title: 'Discover Kenya', eyebrow: 'Destinations', description: 'From Amboseli to the coast, Mount Kenya to the Rift Valley — the destinations and adventure that extend the experience beyond the Mara.' },
  { path: '/culture', title: 'Culture & Food', eyebrow: 'Culture & Food', description: "Kenya's communities, music, art, fashion, culinary traditions and contemporary creativity — the people at the heart of the experience." },
  { path: '/business', title: 'Business & Opportunities', eyebrow: 'Business & Investment', description: "Agriculture, enterprise, investment and Kenya's modern development — the economic dimension of the experience." },
  { path: '/attend', title: 'Attend', eyebrow: 'Attend', description: 'Registration, participation categories and everything you need to join the inaugural 2027 experience.' },
  { path: '/travel', title: 'Travel & Stay', eyebrow: 'Travel & Stay', description: 'Where to stay, how to move around, and how to extend your journey across Kenya.' },
  { path: '/media', title: 'Media & Updates', eyebrow: 'Media', description: 'Announcements, press releases, stories and campaign media.' },
  { path: '/partners', title: 'Partners', eyebrow: 'Partners', description: 'Partnership opportunities for institutions, sponsors and organisations.' },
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
