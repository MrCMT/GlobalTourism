import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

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

  if (panel === 'travel') return <div className="fixed inset-0 z-[100]">
    <button type="button" aria-label="Close travel drawer" onClick={() => setPanel(null)} className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
    <aside role="dialog" aria-modal="true" aria-labelledby="travel-drawer-title" className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-[#c99d42]/35 bg-[#f6f0e4] text-[#1b2119] shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#d8cdb6] px-6 py-5"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#8d6727]">Plan your visit · Kenya</p><button type="button" onClick={() => setPanel(null)} aria-label="Close drawer" className="rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button></div>
      <div className="flex-1 overflow-y-auto px-6 py-8"><h2 id="travel-drawer-title" className="font-serif text-3xl">Plan your visit.</h2><p className="mt-3 text-sm leading-relaxed text-[#626052]">The Kenya Experience takes place 23–25 July 2027. Travel, accommodation and safari services are independently provided; they are not represented as official AFRICA SPECTACLE partners.</p>
        <div className="mt-8 space-y-3"><Link onClick={() => setPanel(null)} to="/countries/kenya/travel" className="flex items-center justify-between border border-[#d8cdb6] bg-white p-4 text-sm font-semibold hover:border-[#b58a3a]">Travel information <ArrowRight className="h-4 w-4 text-[#98702c]" /></Link><a href="https://www.booking.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-[#d8cdb6] bg-white p-4 text-sm font-semibold hover:border-[#b58a3a]">Accommodation · Booking.com <ArrowRight className="h-4 w-4 text-[#98702c]" /></a><a href="https://www.safaribookings.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-[#d8cdb6] bg-white p-4 text-sm font-semibold hover:border-[#b58a3a]">Safari experiences · SafariBookings <ArrowRight className="h-4 w-4 text-[#98702c]" /></a><a href="https://www.google.com/travel/flights" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-[#d8cdb6] bg-white p-4 text-sm font-semibold hover:border-[#b58a3a]">Flights · Google Flights <ArrowRight className="h-4 w-4 text-[#98702c]" /></a><a href="https://magicalkenya.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-[#d8cdb6] bg-white p-4 text-sm font-semibold hover:border-[#b58a3a]">Discover Kenya · Magical Kenya <ArrowRight className="h-4 w-4 text-[#98702c]" /></a></div>
        <p className="mt-8 border-t border-[#d8cdb6] pt-5 text-xs leading-relaxed text-[#777366]">Check provider terms, availability, prices, travel requirements and cancellation policies directly before making a booking.</p>
      </div>
      <div className="border-t border-[#d8cdb6] p-5"><Link onClick={() => setPanel(null)} to="/countries/kenya/travel" className="flex min-h-12 items-center justify-center bg-[#c99d42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b14]">Open travel information</Link></div>
    </aside>
  </div>;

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
      <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#8d6727]">23–25 July 2027 · Kenya</p><h2 id="gateway-dialog-title" className="mt-4 max-w-sm font-serif text-3xl">Attend the Kenya Experience.</h2><p className="mt-4 text-sm leading-relaxed text-[#626052]">The inaugural AFRICA SPECTACLE edition takes place in Kenya, 23–25 July 2027. View the three proposed ticket categories and their indicative USD prices. Ticket sales are not yet open; an enquiry does not confirm a booking.</p>
      <Link onClick={() => setPanel(null)} to="/editions/kenya-2027/attend" className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#c99d42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b14]">BUY TICKETS <ArrowRight className="h-4 w-4" /></Link>
    </section>
  </div>;
}
