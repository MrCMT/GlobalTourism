import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'The Experience', to: '/experience' },
  { label: 'The Migration', to: '/migration' },
  { label: 'Discover Kenya', to: '/discover' },
  { label: 'Motherland', to: '/motherland' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'Media & Partners', to: '/media', children: [
    { label: 'Media Centre', to: '/media' },
    { label: 'Partners & Sponsors', to: '/partners' },
    { label: 'Travel & Accommodation', to: '/travel' },
  ] },
  { label: 'Contact', to: '/contact' },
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
    `whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors 2xl:text-xs 2xl:tracking-[0.1em] ${
      isActive ? 'text-gold-200' : 'text-sand-100/90 hover:text-gold-200'
    }`;

  return (
    <header className={`sticky top-0 z-50 border-b border-gold-300/20 transition-all duration-300 ${
      scrolled ? 'bg-[#080b08]/96 shadow-xl shadow-black/35 backdrop-blur-2xl' : 'bg-[#080b08]/98 backdrop-blur-xl'
    }`}>
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 2xl:px-10">
        <div className="flex min-h-[88px] items-center justify-between gap-3">
          <Link to="/" className="group flex w-[178px] shrink-0 items-center sm:w-[190px] 2xl:w-[205px]" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE golden Africa emblem and wordmark" className="spectacle-logo-glow block h-auto max-h-[104px] w-full object-contain" />
          </Link>

          <div className="hidden shrink-0 flex-col justify-center leading-none md:flex" aria-label="AFRICA SPECTACLE">
            <span className="spectacle-gold-text text-[15px] font-black uppercase tracking-[0.16em] sm:text-[17px]">Africa</span>
            <span className="mt-1 text-[15px] font-black uppercase tracking-[0.16em] text-sand-50 sm:text-[17px]">Spectacle</span>
          </div>

          <nav className="hidden items-center gap-3 2xl:gap-4 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => item.children ? (
              <div key={item.to} className="group relative py-3">
                <NavLink to={item.to} className={linkClass}><span className="inline-flex items-center gap-1.5">{item.label}<ChevronDown className="h-4 w-4 shrink-0 text-[#f0cf78] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" strokeWidth={2.6} aria-hidden="true"/></span></NavLink>
                <div className="invisible absolute left-0 top-full z-20 min-w-60 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-gold-300/25 bg-[#10170f] p-3 shadow-2xl shadow-black/50">
                    {item.children.map(child => <NavLink key={child.to} to={child.to} className="block rounded-lg px-4 py-3 text-sm text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                  </div>
                </div>
              </div>
            ) : <NavLink key={item.to} to={item.to} className={linkClass}>{item.label}</NavLink>)}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 2xl:flex">
            <Link to="/participate" className="inline-flex shrink-0 items-center justify-center border border-[#e5c46d] bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-4 py-3 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#11150e] shadow-[0_0_24px_rgba(215,173,70,.16)] transition hover:brightness-110">
              Join the Experience
            </Link>
          </div>
          <div className="flex shrink-0 items-center gap-3 2xl:hidden">
            <button type="button" className="rounded-md p-2 text-sand-50 transition hover:bg-white/5 hover:text-gold-200" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-primary-navigation">
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && <nav id="mobile-primary-navigation" className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-gold-300/15 bg-[#080b08] px-5 pb-7 pt-4 xl:hidden" aria-label="Mobile navigation">
        <div className="grid gap-1 sm:grid-cols-2">
          {NAV_ITEMS.map(item => <div key={item.to} className="rounded-lg border border-white/5 px-4 py-2">
            <NavLink to={item.to} className={({isActive}) => `flex items-center justify-between py-3 text-xs font-semibold uppercase tracking-[0.15em] ${isActive ? 'text-gold-200' : 'text-sand-100'}`}>{item.label}{item.children && <ChevronDown className="h-5 w-5 shrink-0 text-[#f0cf78]" strokeWidth={2.6} aria-hidden="true"/>}</NavLink>
            {item.children?.map(child => <NavLink key={child.to} to={child.to} className="block py-2 pl-3 text-sm text-sand-200/70 transition hover:text-gold-200">{child.label}</NavLink>)}
          </div>)}
        </div>
        <Link to="/participate" className="mt-5 inline-flex w-full justify-center bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#11150e]">Join the Experience</Link>
      </nav>}
    </header>
  );
}
