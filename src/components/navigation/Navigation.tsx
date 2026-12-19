import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { openGatewayPanel } from '../common/GatewayPanels';

const NAV_ITEMS = [
  { label: 'Kenya 2027', to: '/editions/kenya-2027', children: [
    { label: 'The Kenya Experience', to: '/editions/kenya-2027' },
    { label: 'The three-day programme', to: '/editions/kenya-2027/calendar' },
    { label: 'Attend the experience', to: '/editions/kenya-2027/attend' },
    { label: 'Plan your visit', to: '/countries/kenya/travel' },
  ] },
  { label: 'Discover Africa', to: '/countries', children: [
    { label: 'Explore African countries', to: '/countries' },
    { label: 'Kenya country profile', to: '/countries/kenya' },
    { label: 'Places, nature and journeys', to: '/countries/kenya/places' },
    { label: 'People, culture and heritage', to: '/countries/kenya/culture' },
    { label: 'Enterprise and opportunity', to: '/countries/kenya/business' },
  ] },
  { label: 'MOTHERLAND', to: '/motherland', children: [
    { label: 'The MOTHERLAND story', to: '/motherland' },
  ] },
  { label: 'Watch', to: '/stories', children: [
    { label: 'Films and visual stories', to: '/stories' },
    { label: 'Media centre', to: '/media' },
  ] },
  { label: 'Take part', to: '/participate', children: [
    { label: 'Attend', to: '/editions/kenya-2027/attend' },
    { label: 'Bid to host', to: '/host/bid' },
    { label: 'Host-country voting', to: '/vote/next-africa-destination' },
    { label: 'Partner with us', to: '/participate/partners' },
    { label: 'Media enquiries', to: '/media' },
    { label: 'About the institution', to: '/africa-spectacle' },
    { label: 'Contact', to: '/contact' },
  ] },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroup(null);
    setDesktopOpen(null);
  }, [location.pathname, location.hash]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap text-[11px] font-semibold uppercase tracking-[.07em] transition-colors 2xl:text-xs ${isActive ? 'text-gold-200' : 'text-sand-100/90 hover:text-gold-200'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-gold-300/20 bg-[#080b08]/96 shadow-xl shadow-black/25 backdrop-blur-2xl">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 2xl:px-8">
        <div className="flex min-h-[86px] items-center justify-between gap-3">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE golden Africa emblem" className="spectacle-logo-glow h-[64px] w-[64px] shrink-0 object-contain" />
            <span className="flex flex-col justify-center leading-[.98]" aria-label="AFRICA SPECTACLE">
              <span className="spectacle-gold-text text-[15px] font-black uppercase tracking-[0.13em] sm:text-base">Africa</span>
              <span className="text-[15px] font-black uppercase tracking-[0.13em] text-sand-50 sm:text-base">Spectacle</span>
            </span>
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-5 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map(item => (
              <div key={item.label} className="relative py-3" onMouseEnter={() => setDesktopOpen(item.label)} onMouseLeave={() => setDesktopOpen(null)} onFocusCapture={() => setDesktopOpen(item.label)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDesktopOpen(null); }}>
                <NavLink to={item.to} onClick={() => setDesktopOpen(null)} aria-expanded={desktopOpen === item.label} aria-haspopup="true" className={linkClass}>
                  <span className="inline-flex items-center gap-1.5">{item.label}<ChevronDown className="h-3.5 w-3.5 text-[#f0cf78]" aria-hidden="true" /></span>
                </NavLink>
                <div className={`${desktopOpen === item.label ? 'visible opacity-100' : 'invisible opacity-0'} absolute left-0 top-full z-20 min-w-60 pt-2 transition-opacity duration-150`}>
                  <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-gold-300/25 bg-[#10170f] p-2 shadow-2xl shadow-black/50">
                    {item.label === 'Take part' && <button type="button" onClick={() => { setDesktopOpen(null); openGatewayPanel('participate'); }} className="mb-2 block w-full rounded-lg bg-[#c99d42] px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider text-[#171b14]">Open participation pathways</button>}
                    {item.children.map(child => <NavLink key={child.label} to={child.to} onClick={() => setDesktopOpen(null)} className="block rounded-lg px-4 py-3 text-sm text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <button type="button" onClick={() => openGatewayPanel('travel')} className="px-3 py-3 text-[10px] font-bold uppercase tracking-[.08em] text-sand-100 transition hover:text-gold-200">Plan your visit</button>
            <button type="button" onClick={() => openGatewayPanel('attend')} className="inline-flex items-center justify-center border border-[#e5c46d] bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#11150e] shadow-[0_0_24px_rgba(215,173,70,.16)] transition hover:brightness-110">ATTEND 2027</button>
          </div>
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
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => openGatewayPanel('travel')} className="min-h-12 border border-white/30 px-5 py-3.5 text-sm font-bold uppercase tracking-[.08em] text-sand-100">Plan your visit</button>
          <button type="button" onClick={() => openGatewayPanel('attend')} className="min-h-12 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-5 py-3.5 text-sm font-extrabold uppercase tracking-[.09em] text-[#11150e]">BUY TICKETS</button>
        </div>
        <button type="button" onClick={() => openGatewayPanel('participate')} className="mt-3 w-full border border-gold-300/30 px-4 py-3 text-sm font-semibold text-gold-100">Other ways to take part</button>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-4 text-sm text-sand-200/70"><Link to="/editions" className="hover:text-gold-200">Global editions calendar</Link><Link to="/africa-spectacle" className="hover:text-gold-200">Institutional overview</Link><Link to="/contact" className="hover:text-gold-200">Contact</Link></div>
      </nav>}
    </header>
  );
}
