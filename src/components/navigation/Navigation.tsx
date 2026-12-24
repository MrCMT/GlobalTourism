import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { openGatewayPanel } from '../../lib/gateway-panel-events';

const NAV_ITEMS = [
  { label: 'Discover Africa', to: '/countries', children: [
    { label: 'Explore African countries', to: '/countries' },
    { label: 'Kenya country profile', to: '/countries/kenya' },
    { label: 'Places, nature and journeys', to: '/countries/kenya/places' },
    { label: 'Experiences & discovery', to: '/countries/kenya/experiences' },
  ] },
  { label: 'Kenya 2027', to: '/editions/kenya-2027', children: [
    { label: 'The Kenya Experience', to: '/editions/kenya-2027' },
    { label: 'The three-day programme', to: '/editions/kenya-2027/calendar' },
    { label: 'Attend & registration', to: '/editions/kenya-2027/attend' },
    { label: 'Travel & stay', to: '/editions/kenya-2027/travel' },
  ] },
  { label: 'Global Calendar', to: '/editions', children: [
    { label: 'Global editions calendar', to: '/editions' },
    { label: 'Host nations & bids', to: '/host-nations' },
    { label: 'The World Chooses', to: '/vote/next-africa-destination' },
  ] },
  { label: 'MOTHERLAND', to: '/motherland', children: [
    { label: 'The MOTHERLAND story', to: '/motherland' },
  ] },
  { label: 'Stories', to: '/stories', children: [
    { label: 'African visual stories', to: '/stories' },
    { label: 'Media & live experience', to: '/media' },
  ] },
  { label: 'Take part', to: '/participate', children: [
    { label: 'Attend the Kenya Experience', to: '/editions/kenya-2027/attend' },
    { label: 'Tickets & participation', to: '/editions/kenya-2027/tickets' },
    { label: 'Partnership & enquiries', to: '/participate' },
    { label: 'Media & live experience', to: '/editions/kenya-2027/media' },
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
    `whitespace-nowrap text-[9px] font-bold uppercase tracking-[.045em] transition-colors 2xl:text-[10px] ${isActive ? 'text-gold-200' : 'text-sand-100/90 hover:text-gold-200'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-gold-300/20 bg-[#080b08]/96 text-sand-100 shadow-lg shadow-black/20 backdrop-blur-2xl">
      <div className="border-b border-gold-300/10 bg-black/20">
        <div className="mx-auto flex h-7 max-w-[1600px] items-center justify-end px-3 sm:px-5 2xl:px-8">
          <Link to="/editions/kenya-2027" className="text-[9px] font-bold uppercase tracking-[.14em] text-gold-200/90 transition hover:text-[#fff0bd]" aria-label="Open The Kenya Experience 2027 countdown and details">
            23–25 July 2027 <span className="px-1.5 text-gold-200/45">·</span> The Kenya Experience
          </Link>
        </div>
      </div>

      <div className="mx-auto flex min-h-[68px] max-w-[1600px] items-center gap-3 px-3 py-2 sm:px-5 2xl:gap-5 2xl:px-8">
        <Link to="/" className="group flex w-[150px] shrink-0 items-center gap-1.5 sm:w-[164px]" aria-label="Africa Spectacle home">
          <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE golden Africa emblem" className="spectacle-logo-glow h-[43px] w-[43px] shrink-0 object-contain sm:h-[46px] sm:w-[46px]" />
          <span className="flex min-w-0 flex-col justify-center leading-[.98]" aria-label="AFRICA SPECTACLE">
            <span className="spectacle-gold-text text-[13px] font-black uppercase tracking-[0.11em] sm:text-[14px]">Africa</span>
            <span className="text-[13px] font-black uppercase tracking-[0.11em] text-sand-50 sm:text-[14px]">Spectacle</span>
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-2 2xl:gap-3 xl:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map(item => (
            <div key={item.label} className="relative flex h-[44px] shrink-0 items-center" onMouseEnter={() => setDesktopOpen(item.label)} onMouseLeave={() => setDesktopOpen(null)} onFocusCapture={() => setDesktopOpen(item.label)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDesktopOpen(null); }}>
              <NavLink to={item.to} onClick={() => setDesktopOpen(null)} aria-expanded={desktopOpen === item.label} aria-haspopup="true" className={linkClass}>
                <span className="inline-flex items-center gap-1">{item.label}<ChevronDown className="h-3 w-3 text-[#f0cf78]" aria-hidden="true" /></span>
              </NavLink>
              <div className={`${desktopOpen === item.label ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'} absolute left-0 top-full z-30 min-w-56 pt-1 transition-all duration-150`}>
                <div className="max-h-[75vh] overflow-y-auto rounded-b-lg border border-gold-300/25 bg-[#10170f] p-2 shadow-2xl shadow-black/50">
                  {item.label === 'Take part' && <button type="button" onClick={() => { setDesktopOpen(null); openGatewayPanel('participate'); }} className="mb-2 block w-full rounded-md bg-[#c99d42] px-3 py-2 text-left text-[10px] font-extrabold uppercase tracking-wider text-[#171b14]">Open participation pathways</button>}
                  {item.children.map(child => <NavLink key={child.label} to={child.to} onClick={() => setDesktopOpen(null)} className="block rounded-md px-3 py-2.5 text-xs text-sand-100/85 transition hover:bg-white/5 hover:text-gold-200">{child.label}</NavLink>)}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 xl:flex 2xl:gap-2">
          <button type="button" onClick={() => openGatewayPanel('travel')} className="whitespace-nowrap px-2 py-2 text-[9px] font-bold uppercase tracking-[.045em] text-sand-100 transition hover:text-gold-200 2xl:text-[10px]">Plan your visit</button>
          <button type="button" onClick={() => openGatewayPanel('attend')} className="inline-flex whitespace-nowrap items-center justify-center border border-[#e5c46d] bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[.045em] text-[#11150e] shadow-[0_0_16px_rgba(215,173,70,.12)] transition hover:brightness-110 2xl:text-[10px]">Attend</button>
        </div>

        <button type="button" className="ml-auto rounded-md p-2 text-sand-50 transition hover:bg-white/5 hover:text-gold-200 xl:hidden" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-primary-navigation">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && <nav id="mobile-primary-navigation" className="max-h-[calc(100svh-7rem)] overflow-y-auto border-t border-gold-300/15 bg-[#080b08] px-4 pb-6 pt-3 sm:px-6 xl:hidden" aria-label="Mobile navigation">
        <div className="grid gap-1 sm:grid-cols-2">
          {NAV_ITEMS.map(item => <div key={item.label} className="rounded-lg border border-white/5 px-3 py-1">
            <button type="button" onClick={() => setMobileGroup(v => v === item.label ? null : item.label)} aria-expanded={mobileGroup === item.label} className="flex w-full items-center justify-between py-3 text-left text-xs font-semibold uppercase tracking-[.09em] text-sand-100">{item.label}<ChevronDown className={`h-4 w-4 shrink-0 text-[#f0cf78] transition-transform ${mobileGroup === item.label ? 'rotate-180' : ''}`} aria-hidden="true" /></button>
            {mobileGroup === item.label && <div className="border-t border-white/10 pb-1 pt-1">{item.children.map(child => <NavLink key={child.label} to={child.to} className={({ isActive }) => `block rounded-md px-3 py-2.5 text-sm transition hover:bg-white/5 ${isActive ? 'text-gold-200' : 'text-sand-200/80'}`}>{child.label}</NavLink>)}</div>}
          </div>)}
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => openGatewayPanel('travel')} className="min-h-10 border border-white/30 px-4 py-3 text-xs font-bold uppercase tracking-[.08em] text-sand-100">Plan your visit</button>
          <button type="button" onClick={() => openGatewayPanel('attend')} className="min-h-10 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-4 py-3 text-xs font-extrabold uppercase tracking-[.09em] text-[#11150e]">Attend</button>
        </div>
        <button type="button" onClick={() => openGatewayPanel('participate')} className="mt-2 w-full border border-gold-300/30 px-4 py-3 text-xs font-semibold text-gold-100">Other ways to take part</button>
      </nav>}
    </header>
  );
}
