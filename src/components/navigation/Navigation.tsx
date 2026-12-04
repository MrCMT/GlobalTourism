import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Feather } from 'lucide-react';

interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Explore the Migration', to: '/explore' },
  {
    label: 'Migration Intelligence',
    to: '/intelligence',
    children: [
      { label: 'Species', to: '/intelligence/species' },
      { label: 'Migration Cycle', to: '/intelligence/cycle' },
      { label: 'Habitats & Threats', to: '/intelligence/habitats-threats' },
      { label: 'Evidence Library', to: '/intelligence/evidence' },
      { label: 'Bulletins', to: '/intelligence/bulletins' },
    ],
  },
  { label: 'The Ecosystem', to: '/ecosystem' },
  { label: 'Conservation', to: '/conservation' },
  { label: 'Experiences', to: '/experiences' },
  {
    label: 'Communities',
    to: '/communities',
    children: [
      { label: 'Culture & Heritage', to: '/communities' },
      { label: 'Learn', to: '/learn' },
      { label: 'Stories & Media', to: '/stories' },
    ],
  },
  {
    label: 'Observations',
    to: '/observations',
    children: [
      { label: 'Verified Observations', to: '/observations' },
      { label: 'Submit an Observation', to: '/participate/observe' },
      { label: 'My Observations', to: '/participate/my-observations' },
    ],
  },
  { label: 'Participate', to: '/participate' },
  { label: 'About', to: '/about' },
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

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-gold-300' : 'text-sand-100 hover:text-gold-200'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-savannah-950/95 shadow-lg shadow-savannah-950/30' : 'bg-savannah-950'
      }`}
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-400/15 border border-gold-400/40">
              <Feather className="h-4.5 w-4.5 text-gold-300" strokeWidth={1.75} />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[15px] font-semibold text-sand-50">
                Great Kenya Experience
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-sand-200/70">
                Experience · 2027
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.to} className="relative group">
                  <button
                    className="flex items-center gap-1 text-sm font-medium text-sand-100 hover:text-gold-200 transition-colors"
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </button>
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150">
                    <div className="min-w-52 rounded-lg bg-savannah-900 border border-savannah-700/60 shadow-xl p-2">
                      {item.children.map((c) => (
                        <NavLink
                          key={c.to}
                          to={c.to}
                          className="block rounded-md px-3 py-2 text-sm text-sand-100 hover:bg-savannah-800 hover:text-gold-200 transition-colors"
                        >
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/participate/observe"
              className="hidden sm:inline-flex rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors"
            >
              Report a sighting
            </Link>
            <button
              className="lg:hidden text-sand-50 p-1"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-savannah-800 bg-savannah-950 px-4 pb-4"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item) => (
            <div key={item.to}>
              <NavLink
                to={item.to}
                className="block py-2.5 text-sm font-medium text-sand-100 hover:text-gold-200"
              >
                {item.label}
              </NavLink>
              {item.children && (
                <div className="pl-4 border-l border-savannah-800 ml-2 mb-2">
                  {item.children.map((c) => (
                    <NavLink
                      key={c.to}
                      to={c.to}
                      className="block py-1.5 text-[13px] text-sand-200/80 hover:text-gold-200"
                    >
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/participate/observe"
            className="mt-2 inline-flex rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-savannah-950"
          >
            Report a sighting
          </Link>
        </nav>
      )}
    </header>
  );
}
