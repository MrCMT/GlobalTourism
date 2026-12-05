import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

const FOOTER_SECTIONS = [
  { heading: 'Discover', links: [{ label: 'The Experience', to: '/experience' }, { label: 'The Migration', to: '/migration' }, { label: 'Discover Kenya', to: '/discover' }] },
  { heading: 'Participate', links: [{ label: 'Join the Experience', to: '/participate' }, { label: 'Travel & Accommodation', to: '/travel' }, { label: 'Partners & Sponsors', to: '/partners' }] },
  { heading: 'Knowledge & Media', links: [{ label: 'Media Centre', to: '/media' }, { label: 'Migration Intelligence', to: '/intelligence' }, { label: 'Responsible Tourism', to: '/responsible-tourism' }] },
];

export function Footer() {
  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-20 -top-20 w-96 opacity-[.07]"><img src="/africa-spectacle-logo.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-10 lg:px-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="max-w-sm lg:col-span-2">
          <div className="mb-5 flex items-center gap-3"><img src="/africa-spectacle-logo.svg" alt="Africa Spectacle golden Africa emblem" className="spectacle-logo-glow h-16 w-16"/><span><span className="spectacle-gold-text block font-serif text-base font-bold tracking-[.16em]">AFRICA SPECTACLE</span><span className="mt-2 block text-[9px] font-semibold uppercase tracking-[.2em] text-gold-200/75">Founded in Kenya · Open to the World</span></span></div>
          <p className="text-sm leading-relaxed text-sand-200/70">The World Comes to Witness Africa. A permanent global brand connecting extraordinary natural wonders, living cultures, tourism, creativity and enterprise.</p>
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading}><h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">{section.heading}</h3><ul className="space-y-3">{section.links.map(link => <li key={link.to}><Link to={link.to} className="text-sm text-sand-200/70 transition hover:text-gold-200">{link.label}</Link></li>)}</ul></div>)}
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-sand-200/55 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-5"><a href="mailto:info@africaspectacle.com" className="inline-flex items-center gap-2 hover:text-gold-200"><Mail className="h-4 w-4"/>info@africaspectacle.com</a><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4"/>Permanent founding home · Kenya</span><a href="tel:+254728538676" className="hover:text-gold-200">+254 728 538 676</a></div>
        <div className="flex gap-5"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
      </div>
      <p className="mt-6 max-w-6xl text-[10px] leading-relaxed text-sand-200/40">AFRICA SPECTACLE is a Kenyan-founded global brand initiative. The Great Kenya Experience is its inaugural 2027 expression. Event dates, venues, programme elements and partners remain subject to confirmation and formal approvals. Registration is not permission to enter any national park, reserve or conservancy. Protected-area access remains subject to relevant authorities, permits, fees, capacity and rules. The Great Migration is a shared Serengeti–Mara ecosystem across Kenya and Tanzania; wildlife movements and river crossings cannot be guaranteed to a fixed date. No government endorsement or partnership is implied.</p>
    </div>
  </footer>;
}
