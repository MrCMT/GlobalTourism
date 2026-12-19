import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { CountriesPage } from './pages/CountriesPage';
import { CountryProfilePage } from './pages/CountryProfilePage';
import { GlobalCalendarPage } from './pages/GlobalCalendarPage';
import { HostNationsPage } from './pages/HostNationsPage';
import { KenyaEditionMediaPage } from './pages/KenyaEditionMediaPage';
import { MotherlandPage } from './pages/MotherlandPage';
import { ContactPage } from './pages/ContactPage';
import { VisualStoriesPage } from './pages/VisualStoriesPage';
import { ExplorePage } from './pages/ExplorePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ParticipationPage } from './pages/ParticipationPage';
import { EventBookingPage } from './pages/EventBookingPage';
import { AdminIntakePage } from './pages/AdminIntakePage';
import { AdminEventBookingsPage } from './pages/AdminEventBookingsPage';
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
  ExperienceExplorerPage,
  ExperienceDetailPage,
  TravelPlannerPage,
  DestinationDetailPage,
  CultureFoodPage,
  BusinessOpportunitiesPage,
  AttendPage,
  TicketsPage,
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

      {/* Permanent institution */}
      <Route path="/africa-spectacle" element={<AfricaSpectaclePage />} />
      <Route path="/founding-story" element={<FoundingManifestoPage />} />
      <Route path="/admin/africa-spectacle" element={<AdminAfricaSpectaclePage />} />

      {/* Permanent country directory and reusable country profiles */}
      <Route path="/countries" element={<CountriesPage />} />
      <Route path="/countries/:countrySlug" element={<CountryProfilePage />} />
      <Route path="/countries/kenya/places" element={<DiscoverKenyaPage />} />
      <Route path="/countries/kenya/places/:destinationSlug" element={<DestinationDetailPage />} />
      <Route path="/countries/kenya/experiences" element={<ExperienceExplorerPage />} />
      <Route path="/countries/kenya/experiences/:experienceSlug" element={<ExperienceDetailPage />} />
      <Route path="/countries/kenya/plan" element={<TravelPlannerPage />} />
      <Route path="/countries/kenya/culture" element={<CultureFoodPage />} />
      <Route path="/countries/kenya/business" element={<BusinessOpportunitiesPage />} />
      <Route path="/countries/kenya/travel" element={<TravelStayPage />} />
      <Route path="/countries/kenya/living-planet/great-migration" element={<ExplorePage />} />

      {/* Pan-African editions calendar and reusable national edition routes */}
      <Route path="/editions" element={<GlobalCalendarPage />} />
      <Route path="/host-nations" element={<HostNationsPage />} />
      <Route path="/editions/kenya-2027" element={<GreatExperiencePage />} />
      <Route path="/editions/kenya-2027/calendar" element={<EventCalendarPage />} />
      <Route path="/editions/kenya-2027/attend" element={<AttendPage />} />
      <Route path="/editions/kenya-2027/tickets" element={<TicketsPage />} />
      <Route path="/editions/kenya-2027/register" element={<EventBookingPage />} />
      <Route path="/editions/kenya-2027/travel" element={<TravelStayPage />} />
      <Route path="/editions/kenya-2027/media" element={<KenyaEditionMediaPage />} />
      <Route path="/editions/kenya-2027/media" element={<MediaUpdatesPage />} />
      <Route path="/editions/kenya-2027/partners" element={<PartnersPage />} />

      {/* Stories, media and participation */}
      <Route path="/stories" element={<VisualStoriesPage />} />
      <Route path="/media" element={<MediaUpdatesPage />} />
      <Route path="/motherland" element={<MotherlandPage />} />
      <Route path="/participate" element={<ParticipationPage />} />
      <Route path="/participate/partners" element={<PartnersPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Global host programme and governance */}
      <Route path="/vote/next-africa-destination" element={<DestinationVotePage />} />
      <Route path="/admin/destination-vote" element={<AdminDestinationVotePage />} />
      <Route path="/host/bid" element={<HostCountryBidPage />} />
      <Route path="/admin/host-bids" element={<AdminHostBidsPage />} />

      {/* Compatibility redirects: preserve existing shared links and bookmarks */}
      <Route path="/experience" element={<Navigate to="/editions/kenya-2027" replace />} />
      <Route path="/calendar" element={<Navigate to="/editions/kenya-2027/calendar" replace />} />
      <Route path="/global-calendar" element={<Navigate to="/editions" replace />} />
      <Route path="/attend" element={<Navigate to="/editions/kenya-2027/attend" replace />} />
      <Route path="/book" element={<Navigate to="/editions/kenya-2027/register" replace />} />
      <Route path="/discover" element={<Navigate to="/countries/kenya" replace />} />
      <Route path="/culture" element={<Navigate to="/countries/kenya/culture" replace />} />
      <Route path="/business" element={<Navigate to="/countries/kenya/business" replace />} />
      <Route path="/travel" element={<Navigate to="/countries/kenya/travel" replace />} />
      <Route path="/migration" element={<Navigate to="/countries/kenya/living-planet/great-migration" replace />} />
      <Route path="/explore" element={<Navigate to="/countries/kenya/living-planet/great-migration" replace />} />
      <Route path="/partners" element={<Navigate to="/participate/partners" replace />} />
      <Route path="/visual-stories" element={<Navigate to="/stories" replace />} />

      {/* Policies, intelligence and observation */}
      <Route path="/admin/intake" element={<AdminIntakePage />} />
      <Route path="/admin/event-bookings" element={<AdminEventBookingsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/responsible-tourism" element={<ResponsibleTourismPage />} />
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
