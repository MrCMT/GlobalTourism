import { Outlet, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';
import { SocialDock } from '../navigation/SocialDock';
import { TopAnnouncementStrip } from '../common/TopAnnouncementStrip';
import { AfricaSpectacleGuide } from '../common/AfricaSpectacleGuide';

export function Layout() {
  const location = useLocation();

  useLayoutEffect(() => {
    // A route change starts the visitor at the beginning of the new page,
    // regardless of the scroll position on the previous route.
    window.scrollTo(0, 0);
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="spectacle-site-shell min-h-screen flex flex-col bg-[#090d0a]">
      <TopAnnouncementStrip />
      <Navigation />
      <main data-route={location.pathname} className="relative z-0 flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialDock />
      <AfricaSpectacleGuide />
    </div>
  );
}
