import { Link, Outlet, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';
import { SocialDock } from '../navigation/SocialDock';
import { TopAnnouncementStrip } from '../common/TopAnnouncementStrip';
import { GatewayPanels } from '../common/GatewayPanels';

type Breadcrumb = { label: string; to?: string };

const STATIC_BREADCRUMBS: Record<string, Breadcrumb[]> = {
  '/africa-spectacle': [{ label: 'AFRICA SPECTACLE' }],
  '/founding-story': [{ label: 'AFRICA SPECTACLE', to: '/africa-spectacle' }, { label: 'Founding Story' }],
  '/countries': [{ label: 'Discover Africa', to: '/countries' }],
  '/editions': [{ label: 'Global Editions', to: '/editions' }],
  '/editions/kenya-2027': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027' }],
  '/editions/kenya-2027/calendar': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Programme' }],
  '/editions/kenya-2027/attend': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Attend' }],
  '/editions/kenya-2027/register': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Registration' }],
  '/editions/kenya-2027/travel': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Travel & Stay' }],
  '/editions/kenya-2027/media': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Media' }],
  '/editions/kenya-2027/partners': [{ label: 'Global Editions', to: '/editions' }, { label: 'Kenya 2027', to: '/editions/kenya-2027' }, { label: 'Partners' }],
  '/countries/kenya/places': [{ label: 'Discover Africa', to: '/countries' }, { label: 'Kenya', to: '/countries/kenya' }, { label: 'Places & Journeys' }],
  '/countries/kenya/culture': [{ label: 'Discover Africa', to: '/countries' }, { label: 'Kenya', to: '/countries/kenya' }, { label: 'People, Culture & Heritage' }],
  '/countries/kenya/business': [{ label: 'Discover Africa', to: '/countries' }, { label: 'Kenya', to: '/countries/kenya' }, { label: 'Business & Opportunity' }],
  '/countries/kenya/travel': [{ label: 'Discover Africa', to: '/countries' }, { label: 'Kenya', to: '/countries/kenya' }, { label: 'Travel & Stay' }],
  '/countries/kenya/living-planet/great-migration': [{ label: 'Discover Africa', to: '/countries' }, { label: 'Kenya', to: '/countries/kenya' }, { label: 'Living Planet', to: '/countries/kenya' }, { label: 'The Great Migration' }],
  '/stories': [{ label: 'Watch', to: '/stories' }, { label: 'Films & Visual Stories' }],
  '/media': [{ label: 'Watch', to: '/stories' }, { label: 'Media Centre' }],
  '/motherland': [{ label: 'MOTHERLAND' }],
  '/participate': [{ label: 'Take Part', to: '/participate' }],
  '/participate/partners': [{ label: 'Take Part', to: '/participate' }, { label: 'Partners' }],
  '/participate/observe': [{ label: 'Take Part', to: '/participate' }, { label: 'Submit an Observation' }],
  '/participate/my-observations': [{ label: 'Take Part', to: '/participate' }, { label: 'My Observations' }],
  '/vote/next-africa-destination': [{ label: 'Take Part', to: '/participate' }, { label: 'Host-Country Voting' }],
  '/host/bid': [{ label: 'Take Part', to: '/participate' }, { label: 'Host a Future Edition' }],
  '/contact': [{ label: 'Contact' }],
  '/privacy': [{ label: 'Privacy Policy' }],
  '/terms': [{ label: 'Terms of Use' }],
  '/responsible-tourism': [{ label: 'Responsible Tourism' }],
  '/intelligence': [{ label: 'Living Planet Intelligence' }],
  '/intelligence/species': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Species' }],
  '/intelligence/cycle': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Migration Cycle' }],
  '/intelligence/habitats-threats': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Habitats & Threats' }],
  '/intelligence/evidence': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Evidence' }],
  '/intelligence/bulletins': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Field Bulletins' }],
  '/observations': [{ label: 'Living Planet Intelligence', to: '/intelligence' }, { label: 'Observations' }],
};

function getBreadcrumbs(pathname: string): Breadcrumb[] {
  if (pathname === '/' || pathname.startsWith('/admin/') || pathname.startsWith('/auth/')) return [];
  const exact = STATIC_BREADCRUMBS[pathname];
  if (exact) return [{ label: 'Home', to: '/' }, ...exact];

  const countryMatch = pathname.match(/^\/countries\/([^/]+)$/);
  if (countryMatch) {
    const slug = countryMatch[1];
    const name = slug.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
    return [{ label: 'Home', to: '/' }, { label: 'Discover Africa', to: '/countries' }, { label: name }];
  }

  const labels: Record<string, string> = {
    '/participate': 'Take Part',
    '/stories': 'Films & Visual Stories',
    '/media': 'Media Centre',
  };
  const lastSegment = pathname.split('/').filter(Boolean).pop() ?? '';
  const fallback = labels[pathname] ?? lastSegment.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
  return [{ label: 'Home', to: '/' }, { label: fallback }];
}

function Breadcrumbs({ pathname }: { pathname: string }) {
  const crumbs = getBreadcrumbs(pathname);
  if (!crumbs.length) return null;

  return (
    <div className="border-b border-white/[0.07] bg-[#0b100c]/95">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1600px] px-4 py-2.5 sm:px-6 2xl:px-8">
        <ol className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap text-[12px] leading-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {crumbs.map((crumb, index) => {
            const isCurrent = index === crumbs.length - 1;
            return (
              <li key={`${crumb.label}-${index}`} className="flex min-w-0 shrink-0 items-center gap-2">
                {index > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#a98a4b]/65" />}
                {crumb.to && !isCurrent ? (
                  <Link to={crumb.to} className="text-sand-200/65 transition-colors hover:text-[#f0d58d] focus-visible:text-[#f0d58d]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current={isCurrent ? 'page' : undefined} className={isCurrent ? 'max-w-[48vw] truncate font-semibold tracking-[.015em] text-[#f0d58d]' : 'text-sand-200/65'}>
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}

export function Layout() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    // A new page always starts at the top; query-only changes preserve position.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  return (
    <div className="spectacle-site-shell min-h-screen flex flex-col bg-[#090d0a]">
      <TopAnnouncementStrip />
      <Navigation />
      <Breadcrumbs pathname={location.pathname} />
      <main data-route={location.pathname} className="relative z-0 flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialDock />
      <GatewayPanels />
    </div>
  );
}
