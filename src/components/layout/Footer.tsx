import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

const FOOTER_SECTIONS = [
  { heading: 'The Experience', links: [{ label: 'The Experience', to: '/experience' }, { label: 'The Migration', to: '/migration' }, { label: 'Discover Kenya', to: '/discover' }] },
  { heading: 'Participate', links: [{ label: 'Join the Experience', to: '/participate' }, { label: 'Travel & Accommodation', to: '/travel' }, { label: 'Partners & Sponsors', to: '/partners' }] },
  { heading: 'Media & Information', links: [{ label: 'Media Centre', to: '/media' }, { label: 'Migration Intelligence', to: '/intelligence' }, { label: 'Responsible Tourism', to: '/responsible-tourism' }] },
];

export function Footer() {
  return <footer className="bg-[#090d0a] text-sand-100">
    <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-10 lg:px-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="max-w-sm lg:col-span-2">
          <div className="mb-5 flex items-center gap-3"><img src="/africa-spectacle-logo.svg" alt="Africa Spectacle" className="h-14 w-14"/><span><span className="block font-serif text-base font-semibold tracking-[.15em] text-[#f7edcf]">AFRICA SPECTACLE</span><span className="mt-2 block text-[9px] uppercase tracking-[.18em] text-gold-200/70">The Great Kenya Experience · 2027</span></span></div>
          <p className="text-sm leading-relaxed text-sand-200/70">Experience Kenya. Experience Africa. A global celebration inspired by the Great Migration and the extraordinary people, places and possibilities of Kenya.</p>
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading}><h3 className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-gold-300">{section.heading}</h3><ul className="space-y-3">{section.links.map(link => <li key={link.to}><Link to={link.to} className="text-sm text-sand-200/70 transition hover:text-gold-200">{link.label}</Link></li>)}</ul></div>)}
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-sand-200/55 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-5"><a href="mailto:info@africaspectacle.com" className="inline-flex items-center gap-2 hover:text-gold-200"><Mail className="h-4 w-4"/>info@africaspectacle.com</a><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4"/>Kenya</span><a href="tel:+254728538676" className="hover:text-gold-200">+254 728 538 676</a></div>
        <div className="flex gap-5"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
      </div>
      <p className="mt-6 max-w-6xl text-[10px] leading-relaxed text-sand-200/40">Africa Spectacle — The Great Kenya Experience, Inaugural 2027. An independent initiative under development; event dates and programme elements remain subject to formal approval. Registration is not permission to enter any national park, reserve or conservancy. Protected-area access remains subject to the relevant authorities, permits, fees, capacity and rules. The Great Migration is a shared Serengeti–Mara ecosystem across Kenya and Tanzania; wildlife movements and river crossings cannot be guaranteed to a fixed date. No government endorsement or partnership is implied.</p>
    </div>
  </footer>;
}
