import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { CountriesPage } from './pages/CountriesPage';
import { GlobalCalendarPage } from './pages/GlobalCalendarPage';
import { MotherlandPage } from './pages/MotherlandPage';
import { ContactPage } from './pages/ContactPage';
import { VisualStoriesPage } from './pages/VisualStoriesPage';
import { ExplorePage } from './pages/ExplorePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ParticipationPage } from './pages/ParticipationPage';
import { EventBookingPage } from './pages/EventBookingPage';
import { AdminIntakePage } from './pages/AdminIntakePage';
import { PrivacyPage, TermsPage, ResponsibleTourismPage } from './pages/PolicyPages';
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
import { FoundingManifestoPage } from './pages/FoundingManifestoPage';
import { AfricaSpectaclePage } from './pages/AfricaSpectaclePage';
import { AdminAfricaSpectaclePage } from './pages/AdminAfricaSpectaclePage';
import { DestinationVotePage } from './pages/DestinationVotePage';
import { AdminDestinationVotePage } from './pages/AdminDestinationVotePage';
import { HostCountryBidPage } from './pages/HostCountryBidPage';
import { AdminHostBidsPage } from './pages/AdminHostBidsPage';
import { EventCalendarPage } from './pages/EventCalendarPage';
import {
  GreatExperiencePage,
  DiscoverKenyaPage,
  CultureFoodPage,
  BusinessOpportunitiesPage,
  AttendPage,
  TravelStayPage,
  MediaUpdatesPage,
  PartnersPage,
} from './pages/ExperiencePages';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000, retry: 1, refetchOnWindowFocus: false } },
});

export function AppRoutes() {
  return <ErrorBoundary><QueryClientProvider client={queryClient}><AuthProvider><BrowserRouter><Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/africa-spectacle" element={<AfricaSpectaclePage />} />
      <Route path="/countries" element={<CountriesPage />} />
      <Route path="/global-calendar" element={<GlobalCalendarPage />} />
      <Route path="/admin/africa-spectacle" element={<AdminAfricaSpectaclePage />} />
      <Route path="/vote/next-africa-destination" element={<DestinationVotePage />} />
      <Route path="/admin/destination-vote" element={<AdminDestinationVotePage />} />
      <Route path="/host/bid" element={<HostCountryBidPage />} />
      <Route path="/admin/host-bids" element={<AdminHostBidsPage />} />
      <Route path="/founding-story" element={<FoundingManifestoPage />} />
      <Route path="/calendar" element={<EventCalendarPage />} />
      <Route path="/motherland" element={<MotherlandPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/visual-stories" element={<VisualStoriesPage />} />
      <Route path="/migration" element={<ExplorePage />} />
      <Route path="/explore" element={<Navigate to="/migration" replace />} />
      <Route path="/experience" element={<GreatExperiencePage />} />
      <Route path="/discover" element={<DiscoverKenyaPage />} />
      <Route path="/culture" element={<CultureFoodPage />} />
      <Route path="/business" element={<BusinessOpportunitiesPage />} />
      <Route path="/attend" element={<AttendPage />} />
      <Route path="/book" element={<EventBookingPage />} />
      <Route path="/participate" element={<ParticipationPage />} />
      <Route path="/admin/intake" element={<AdminIntakePage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/responsible-tourism" element={<ResponsibleTourismPage />} />
      <Route path="/travel" element={<TravelStayPage />} />
      <Route path="/media" element={<MediaUpdatesPage />} />
      <Route path="/partners" element={<PartnersPage />} />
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
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes></BrowserRouter></AuthProvider></QueryClientProvider></ErrorBoundary>;
}
