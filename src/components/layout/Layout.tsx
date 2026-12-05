import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';
import { SocialDock } from '../navigation/SocialDock';
import { TopAnnouncementStrip } from '../common/TopAnnouncementStrip';

export function Layout() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <TopAnnouncementStrip />
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialDock />
    </div>
  );
}
