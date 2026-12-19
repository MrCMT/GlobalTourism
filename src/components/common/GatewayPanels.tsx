import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Compass, Hotel, Binoculars, Plane, MapPin, ExternalLink } from 'lucide-react';

type PanelName = 'attend' | 'travel' | 'participate' | null;
declare global { interface WindowEventMap { 'as:gateway-panel': CustomEvent<{ panel: Exclude<PanelName, null> }> } }
export function openGatewayPanel(panel: Exclude<PanelName, null>) {
  window.dispatchEvent(new CustomEvent('as:gateway-panel', { detail: { panel } }));
}
const participationLinks = [
  { label: 'Host-country bid', to: '/host/bid', note: 'For authorised national representatives' },
  { label: 'Destination vote', to: '/vote/next-africa-destination', note: 'Public voting campaign and launch status' },
  { label: 'Partners & sponsors', to: '/participate/partners', note: 'Institutional and commercial collaboration' },
  { label: 'Media enquiries', to: '/media', note: 'Press, broadcasters and production teams' },
];

export function GatewayPanels() {
  const [panel, setPanel] = useState<PanelName>(null);
  useEffect(() => {
    const open = (event: WindowEventMap['as:gateway-panel']) => setPanel(event.detail.panel);
    window.addEventListener('as:gateway-panel', open);
    return () => window.removeEventListener('as:gateway-panel', open);
  }, []);
  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setPanel(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [panel]);
  if (!panel) return null;

  if (panel === 'travel') {
    const options = [
      { title: 'Travel information', note: 'Kenya visitor guide', to: '/countries/kenya/travel', icon: Compass, external: false },
      { title: 'Accommodation', note: 'Booking.com', to: 'https://www.booking.com/', icon: Hotel, external: true },
      { title: 'Safari experiences', note: 'SafariBookings', to: 'https://www.safaribookings.com/', icon: Binoculars, external: true },
      { title: 'Flights', note: 'Google Flights', to: 'https://www.google.com/travel/flights', icon: Plane, external: true },
      { title: 'Discover Kenya', note: 'Magical Kenya', to: 'https://magicalkenya.com/', icon: MapPin, external: true },
    ];
    return <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      <button type="button" aria-label="Close travel panel" onClick={() => setPanel(null)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <section role="dialog" aria-modal="true" aria-labelledby="travel-panel-title" className="relative flex max-h-[90dvh] w-full max-w-[680px] flex-col overflow-hidden rounded-2xl border border-[#b99146]/60 bg-[#101710] text-[#f6f0e4] shadow-[0_24px_90px_rgba(0,0,0,.65)]">
        <div className="h-1 shrink-0 bg-[linear-gradient(90deg,#8d6428,#f2d88a,#8d6428)]" />
        <div className="relative shrink-0 border-b border-[#c99d42]/25 bg-[radial-gradient(ellipse_at_top_right,#39452a_0%,#172016_48%,#101710_100%)] px-5 pb-5 pt-6 sm:px-8 sm:pb-6">
          <button type="button" autoFocus onClick={() => setPanel(null)} aria-label="Close plan your visit" className="absolute right-4 top-4 rounded-full border border-[#d8b866]/30 p-2 text-[#f1d68a] transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f1d68a]"><X className="h-5 w-5" /></button>
          <p className="pr-10 text-[10px] font-bold uppercase tracking-[.22em] text-[#e5c573]">Kenya Experience · 23–25 July 2027</p>
          <h2 id="travel-panel-title" className="mt-2 font-serif text-3xl sm:text-4xl">Plan your visit</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#e3dcc9]">Explore travel information and independent services for your Kenya journey.</p>
        </div>
        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid gap-2 sm:grid-cols-2">
            {options.map(({ title, note, to, icon: Icon, external }) => {
              const content = <><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c99d42]/25 bg-[#c99d42]/10 text-[#e7c777]"><Icon className="h-5 w-5" aria-hidden="true" /></span><span className="min-w-0 flex-1"><span className="block text-sm font-bold">{title}</span><span className="mt-0.5 block text-xs text-[#c5c4af]">{note}</span></span>{external ? <ExternalLink className="h-4 w-4 shrink-0 text-[#d6b96b]" aria-hidden="true" /> : <ArrowRight className="h-4 w-4 shrink-0 text-[#d6b96b]" aria-hidden="true" />}</>;
              const cls = "flex min-h-[72px] items-center gap-3 rounded-xl border border-[#c99d42]/25 bg-[#1b241a] px-3 py-3 transition hover:border-[#e5c573] hover:bg-[#263022] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e5c573]";
              return external ? <a key={title} href={to} target="_blank" rel="noopener noreferrer" className={cls}>{content}</a> : <Link key={title} to={to} onClick={() => setPanel(null)} className={cls}>{content}</Link>;
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#b9b7a5]">External providers are independent. Check availability, prices, terms and travel requirements directly before booking.</p>
        </div>
      </section>
    </div>;
  }

  if (panel === 'participate') return <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <button type="button" aria-label="Close participation dialog" onClick={() => setPanel(null)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
    <section role="dialog" aria-modal="true" aria-labelledby="gateway-dialog-title" className="relative w-full max-w-xl border border-[#c99d42]/40 bg-[#f6f0e4] p-6 text-[#1b2119] shadow-2xl sm:p-9">
      <button type="button" onClick={() => setPanel(null)} aria-label="Close dialog" className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button>
      <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#8d6727]">Join the institution</p><h2 id="gateway-dialog-title" className="mt-4 font-serif text-3xl">Take part in AFRICA SPECTACLE.</h2><p className="mt-4 text-sm leading-relaxed text-[#626052]">Choose the pathway that describes your interest. Each opens its relevant information and next step.</p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">{participationLinks.map(item => <Link key={item.to} onClick={() => setPanel(null)} to={item.to} className="border border-[#d8cdb6] bg-white p-4 transition hover:border-[#b58a3a]"><span className="block text-sm font-bold">{item.label}</span><span className="mt-1 block text-xs leading-relaxed text-[#777366]">{item.note}</span></Link>)}</div>
    </section>
  </div>;

  return <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <button type="button" aria-label="Close attendance dialog" onClick={() => setPanel(null)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
    <section role="dialog" aria-modal="true" aria-labelledby="gateway-dialog-title" className="relative w-full max-w-lg border border-[#c99d42]/40 bg-[#f6f0e4] p-6 text-[#1b2119] shadow-2xl sm:p-9">
      <button type="button" onClick={() => setPanel(null)} aria-label="Close dialog" className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button>
      <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#8d6727]">23–25 July 2027 · Kenya</p><h2 id="gateway-dialog-title" className="mt-4 max-w-sm font-serif text-3xl">Attend the Kenya Experience.</h2><p className="mt-4 text-sm leading-relaxed text-[#626052]">The inaugural AFRICA SPECTACLE edition takes place in Kenya, 23–25 July 2027. Ticket categories, fees and access conditions will be published only after formal approval. Ticket sales are not open; an attendance request does not confirm a booking.</p>
      <Link onClick={() => setPanel(null)} to="/editions/kenya-2027/tickets" className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#c99d42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b14]">VIEW TICKET STATUS <ArrowRight className="h-4 w-4" /></Link>
    </section>
  </div>;
}
