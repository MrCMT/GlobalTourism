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
      isActive ? 'text-gold-200' : 'text-sand-100/90 hover:text-gold-200'
    }`;

  return (
    <header className={`sticky top-0 z-50 border-b border-gold-300/20 transition-all duration-300 ${
      scrolled ? 'bg-[#080b08]/96 shadow-xl shadow-black/35 backdrop-blur-2xl' : 'bg-[#080b08]/98 backdrop-blur-xl'
    }`}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 2xl:px-10">
        <div className="flex min-h-[82px] items-center justify-between gap-4">
          <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-3" aria-label="Africa Spectacle home">
            <span className="relative flex h-12 w-12 items-center justify-center sm:h-[58px] sm:w-[58px]">
              <span className="absolute inset-0 rounded-full bg-[#e4b943]/15 blur-xl transition group-hover:bg-[#e4b943]/30" />
              <img src="/africa-spectacle-logo.svg" alt="Africa Spectacle golden Africa emblem" className="spectacle-logo-glow relative h-full w-full object-contain" />
            </span>
            <span className="min-w-0 leading-none">
              <span className="spectacle-gold-text block whitespace-nowrap font-serif text-[14px] font-bold tracking-[0.15em] sm:text-[17px] sm:tracking-[0.18em]">AFRICA SPECTACLE</span>
              <span className="mt-2 block whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.2em] text-[#e8d6a4]/75 sm:text-[8px] sm:tracking-[0.24em]">Founded in Kenya · Open to the World</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 2xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => item.children ? (
              <div key={item.to} className="group relative">
                <NavLink to={item.to} className={linkClass}>{item.label}</NavLink>
                <div className="invisible absolute left-0 top-full z-20 min-w-56 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-gold-300/25 bg-[#10170f] p-2 shadow-2xl shadow-black/50">
                    {item.children.map(child => <NavLink key={child.to} to={child.to} className="block rounded-lg px-4 py-3 text-sm text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                  </div>
                </div>
              </div>
            ) : <NavLink key={item.to} to={item.to} className={linkClass}>{item.label}</NavLink>)}
          </nav>

          <div className="hidden items-center gap-4 2xl:flex">
            <LanguageSelector />
            <Link to="/participate" className="inline-flex items-center justify-center border border-[#e5c46d] bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#11150e] shadow-[0_0_24px_rgba(215,173,70,.16)] transition hover:brightness-110">
              Join the Experience
            </Link>
          </div>
          <div className="flex items-center gap-3 2xl:hidden">
            <LanguageSelector compact />
            <button className="p-2 text-sand-50" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && <nav className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-gold-300/15 bg-[#080b08] px-5 pb-6 pt-3 2xl:hidden" aria-label="Mobile navigation">
        {NAV_ITEMS.map(item => <div key={item.to}>
          <NavLink to={item.to} className="block border-b border-white/5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-sand-100">{item.label}</NavLink>
          {item.children?.map(child => <NavLink key={child.to} to={child.to} className="block py-2 pl-4 text-sm text-sand-200/70">{child.label}</NavLink>)}
        </div>)}
        <Link to="/participate" className="mt-5 inline-flex w-full justify-center bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#11150e]">Join the Experience</Link>
      </nav>}
    </header>
  );
}
