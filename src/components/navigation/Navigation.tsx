import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'AFRICA SPECTACLE', to: '/africa-spectacle', children: [
    { label: 'Institutional Overview', to: '/africa-spectacle' },
    { label: 'Founding Declaration', to: '/founding-story' },
    { label: 'Global Calendar & Editions', to: '/editions' },
    { label: 'Host Nations', to: '/africa-spectacle#hosts' },
    { label: 'National Host Bids', to: '/host/bid' },
    { label: 'The World Chooses · Vote', to: '/vote/next-africa-destination' },
  ] },
  { label: 'Discover Africa', to: '/countries', children: [
    { label: 'Explore Africa', to: '/africa-spectacle#explore' },
    { label: 'African Countries', to: '/countries' },
    { label: 'Nature & Wildlife', to: '/africa-spectacle#discover-living-planet' },
    { label: 'People & Civilisations', to: '/africa-spectacle#discover-people-civilisations' },
    { label: 'Culture & Heritage', to: '/africa-spectacle#discover-people-civilisations' },
    { label: 'Places & Journeys', to: '/africa-spectacle#discover-discovery-experience' },
    { label: 'Business, Industry & Innovation', to: '/africa-spectacle#discover-human-excellence-innovation' },
    { label: 'Knowledge, Education & Achievement', to: '/africa-spectacle#discover-human-excellence-innovation' },
  ] },
  { label: 'Countries', to: '/countries', children: [
    { label: 'All African Countries', to: '/countries' },
    { label: 'Kenya · Country Profile', to: '/countries/kenya' },
  ] },
  { label: 'Editions & Events', to: '/editions', children: [
    { label: 'Global Editions Calendar', to: '/editions' },
    { label: 'THE KENYA EXPERIENCE 2027', to: '/editions/kenya-2027' },
    { label: 'THE KENYA MOMENT · 24 July', to: '/editions/kenya-2027#kenya-moment' },
    { label: 'Kenya Edition · Three-day Calendar', to: '/editions/kenya-2027/calendar' },
    { label: 'Attend the Kenya Experience', to: '/editions/kenya-2027/attend' },
  ] },
  { label: 'Stories & Media', to: '/stories', children: [
    { label: 'Africa Stories', to: '/stories' },
    { label: 'Media Centre', to: '/media' },
    { label: 'MOTHERLAND', to: '/motherland' },
  ] },
  { label: 'Participate', to: '/participate', children: [
    { label: 'Participation Pathways', to: '/participate' },
    { label: 'Partners & Sponsors', to: '/participate/partners' },
    { label: 'Contact', to: '/contact' },
  ] },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroup(null);
    setDesktopOpen(null);
  }, [location.pathname, location.hash]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.045em] transition-colors 2xl:text-[11px] ${isActive ? 'text-gold-200' : 'text-sand-100/90 hover:text-gold-200'}`;

  return (
    <header className={`sticky top-0 z-50 border-b border-gold-300/20 transition-all duration-300 ${scrolled ? 'bg-[#080b08]/96 shadow-xl shadow-black/35 backdrop-blur-2xl' : 'bg-[#080b08]/98 backdrop-blur-xl'}`}>
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 2xl:px-8">
        <div className="flex min-h-[86px] items-center justify-between gap-3">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE golden Africa emblem" className="spectacle-logo-glow h-[64px] w-[64px] shrink-0 object-contain" />
            <span className="flex flex-col justify-center leading-[.98]" aria-label="AFRICA SPECTACLE">
              <span className="spectacle-gold-text text-[15px] font-black uppercase tracking-[0.13em] sm:text-base">Africa</span>
              <span className="text-[15px] font-black uppercase tracking-[0.13em] text-sand-50 sm:text-base">Spectacle</span>
            </span>
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <div key={item.to} className="relative py-3" onMouseEnter={() => setDesktopOpen(item.label)} onMouseLeave={() => setDesktopOpen(null)} onFocusCapture={() => setDesktopOpen(item.label)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDesktopOpen(null); }}>
                <NavLink to={item.to} onClick={() => setDesktopOpen(null)} aria-expanded={desktopOpen === item.label} aria-haspopup="true" className={linkClass}>
                  <span className="inline-flex items-center gap-1">{item.label}<ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#f0cf78] transition-transform duration-200" aria-hidden="true" /></span>
                </NavLink>
                <div className={`${desktopOpen === item.label ? 'visible opacity-100' : 'invisible opacity-0'} absolute left-0 top-full z-20 min-w-60 pt-2 transition-opacity duration-150`}>
                  <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-gold-300/25 bg-[#10170f] p-2 shadow-2xl shadow-black/50">
                    {item.children.map(child => <NavLink key={child.label} to={child.to} onClick={() => setDesktopOpen(null)} className="block rounded-lg px-4 py-3 text-sm text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <Link to="/editions/kenya-2027/attend" className="hidden shrink-0 items-center justify-center border border-[#e5c46d] bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-3 py-3 text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#11150e] shadow-[0_0_24px_rgba(215,173,70,.16)] transition hover:brightness-110 xl:inline-flex">Attend THE KENYA EXPERIENCE</Link>
          <button type="button" className="rounded-md p-2 text-sand-50 transition hover:bg-white/5 hover:text-gold-200 xl:hidden" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-primary-navigation">{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>
      {mobileOpen && <nav id="mobile-primary-navigation" className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-gold-300/15 bg-[#080b08] px-4 pb-7 pt-4 sm:px-6 xl:hidden" aria-label="Mobile navigation">
        <div className="grid gap-1 sm:grid-cols-2">
          {NAV_ITEMS.map(item => <div key={item.label} className="rounded-lg border border-white/5 px-4 py-2">
            <button type="button" onClick={() => setMobileGroup(v => v === item.label ? null : item.label)} aria-expanded={mobileGroup === item.label} className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold uppercase tracking-[.09em] text-sand-100">{item.label}<ChevronDown className={`h-5 w-5 shrink-0 text-[#f0cf78] transition-transform ${mobileGroup === item.label ? 'rotate-180' : ''}`} aria-hidden="true" /></button>
            {mobileGroup === item.label && <div className="border-t border-white/10 pb-2 pt-1">{item.children.map(child => <NavLink key={child.label} to={child.to} className={({ isActive }) => `block rounded-md px-3 py-3 text-base transition hover:bg-white/5 ${isActive ? 'text-gold-200' : 'text-sand-200/80'}`}>{child.label}</NavLink>)}</div>}
          </div>)}
        </div>
        <Link to="/editions/kenya-2027/attend" className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-5 py-3.5 text-sm font-extrabold uppercase tracking-[.09em] text-[#11150e]">Attend THE KENYA EXPERIENCE</Link>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-4 text-sm text-sand-200/70"><Link to="/editions" className="hover:text-gold-200">Global editions calendar</Link><Link to="/countries/kenya/travel" className="hover:text-gold-200">Travel to Kenya</Link><Link to="/contact" className="hover:text-gold-200">Contact</Link></div>
      </nav>}
    </header>
  );
}
