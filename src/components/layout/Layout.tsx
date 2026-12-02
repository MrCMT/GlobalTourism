import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from '../navigation/Navigation';
import { Footer } from './Footer';

export function Layout() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
