import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';
import { SocialDock } from '../navigation/SocialDock';
import { TopAnnouncementStrip } from '../common/TopAnnouncementStrip';

export function Layout() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="spectacle-site-shell min-h-screen flex flex-col bg-[#090d0a]">
      <TopAnnouncementStrip />
      <Navigation />
      <main className="relative z-0 flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialDock />
    </div>
  );
}
