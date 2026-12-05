import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'The Experience', to: '/experience' },
  { label: 'The Migration', to: '/migration' },
  { label: 'Discover Kenya', to: '/discover' },
  { label: 'Media & Partners', to: '/media', children: [
    { label: 'Media Centre', to: '/media' },
    { label: 'Partners & Sponsors', to: '/partners' },
    { label: 'Travel & Accommodation', to: '/travel' },
  ] },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
      isActive ? 'text-gold-300' : 'text-sand-100/90 hover:text-gold-200'
    }`;

  return (
    <header className={`sticky top-0 z-50 border-b border-gold-300/15 transition-colors duration-300 ${
      scrolled ? 'bg-[#090d0a]/95 shadow-xl shadow-black/30 backdrop-blur-xl' : 'bg-[#090d0a]'
    }`}>
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 xl:px-10">
        <div className="flex min-h-[76px] items-center justify-between gap-5">
          <Link to="/" className="flex min-w-0 shrink-0 items-center gap-3" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-logo.svg" alt="Africa Spectacle emblem" className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="leading-none">
              <span className="block font-serif text-[14px] font-semibold tracking-[0.17em] text-[#f7edcf] sm:text-[16px]">AFRICA SPECTACLE</span>
              <span className="mt-2 block text-[8px] uppercase tracking-[0.22em] text-gold-200/75">The Great Kenya Experience · 2027</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => item.children ? (
              <div key={item.to} className="group relative">
                <NavLink to={item.to} className={linkClass}>{item.label}</NavLink>
                <div className="invisible absolute left-0 top-full z-20 min-w-56 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-gold-300/20 bg-[#10170f] p-2 shadow-2xl">
                    {item.children.map(child => <NavLink key={child.to} to={child.to} className="block rounded-lg px-4 py-3 text-sm text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                  </div>
                </div>
              </div>
            ) : <NavLink key={item.to} to={item.to} className={linkClass}>{item.label}</NavLink>)}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <LanguageSelector />
            <Link to="/participate" className="inline-flex items-center justify-center border border-gold-300 bg-gold-300 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#11150e] transition hover:bg-gold-200">
              Join the Experience
            </Link>
          </div>
          <div className="flex items-center gap-3 xl:hidden">
            <LanguageSelector compact />
            <button className="p-2 text-sand-50" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && <nav className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-gold-300/15 bg-[#090d0a] px-5 pb-6 pt-3 xl:hidden" aria-label="Mobile navigation">
        {NAV_ITEMS.map(item => <div key={item.to}>
          <NavLink to={item.to} className="block border-b border-white/5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-sand-100">{item.label}</NavLink>
          {item.children?.map(child => <NavLink key={child.to} to={child.to} className="block py-2 pl-4 text-sm text-sand-200/70">{child.label}</NavLink>)}
        </div>)}
        <Link to="/participate" className="mt-5 inline-flex w-full justify-center bg-gold-300 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#11150e]">Join the Experience</Link>
      </nav>}
    </header>
  );
}
