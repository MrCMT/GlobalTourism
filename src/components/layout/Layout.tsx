import { Outlet, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';
import { SocialDock } from '../navigation/SocialDock';
import { TopAnnouncementStrip } from '../common/TopAnnouncementStrip';
import { GatewayPanels } from '../common/GatewayPanels';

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
      <main data-route={location.pathname} className="relative z-0 flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialDock />
      <GatewayPanels />
    </div>
  );
}
