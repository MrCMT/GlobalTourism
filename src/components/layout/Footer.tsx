import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const FOOTER_SECTIONS = [
  { heading: 'Discover', links: [{ label: 'The Experience', to: '/experience' }, { label: 'The Migration', to: '/migration' }, { label: 'Discover Kenya', to: '/discover' }, { label: 'Africa in Pictures', to: '/visual-stories' }] },
  { heading: 'Take Part', links: [{ label: 'Join the Experience', to: '/participate' }, { label: 'Book Kenya Spectacle 2027', to: '/book' }, { label: 'Travel & Accommodation', to: '/travel' }, { label: 'Partners & Sponsors', to: '/partners' }] },
  { heading: 'Stories & Information', links: [{ label: 'Motherland Dedication', to: '/motherland' }, { label: 'Media Centre', to: '/media' }, { label: 'Migration Intelligence', to: '/intelligence' }, { label: 'Responsible Tourism', to: '/responsible-tourism' }] },
];

const SOCIALS = [
  { name: 'Facebook', color: '#1877F2' },
  { name: 'Instagram', color: 'linear-gradient(45deg,#FEDA75,#D62976 55%,#4F5BD5)' },
  { name: 'LinkedIn', color: '#0A66C2' },
  { name: 'X', color: '#000000' },
  { name: 'YouTube', color: 'transparent' },
];

function SocialMark({ name }: { name: string }) {
  if (name === 'Facebook') return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.002 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.02 1.792-4.687 4.533-4.687 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.93-1.956 1.885v2.257h3.328l-.532 3.469h-2.796v8.385C19.612 23.075 24 18.092 24 12.073Z"/></svg>;
  if (name === 'Instagram') return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="18" cy="6.5" r="1.25" fill="currentColor"/></svg>;
  if (name === 'LinkedIn') return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.554V9H3.56v11.452Z"/></svg>;
  if (name === 'X') return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M18.901 1.153h3.68L14.54 10.06 24 22.847h-7.406l-5.8-7.584-6.637 7.584H.475l8.6-9.832L0 1.153h7.594l5.243 6.932zM17.61 20.595h2.039L6.486 3.287H4.298z"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="4" fill="#FF0033"/><path d="m10 8 6 4-6 4z" fill="#FFFFFF"/></svg>;
}

export function Footer() {
  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-20 -top-20 w-96 opacity-[.06]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-10 lg:px-16">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-center" aria-label="Africa Spectacle home"><img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="spectacle-logo-glow h-auto w-[190px] max-w-full" /></Link>
          <div className="mt-7">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">Follow the journey</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SOCIALS.map(social => <a key={social.name} href="#" onClick={event => event.preventDefault()} aria-label={`${social.name} profile coming soon`} title={`${social.name} — profile coming soon`} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-200" style={{ background: social.color }}><SocialMark name={social.name}/></a>)}
            </div>
          </div>
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading}><h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">{section.heading}</h3><ul className="space-y-3">{section.links.map(link => <li key={link.to}><Link to={link.to} className="text-sm text-sand-200/70 transition hover:text-gold-200">{link.label}</Link></li>)}</ul></div>)}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">Contact</h3>
          <div className="space-y-4 text-sm text-sand-200/75">
            <a href="mailto:info@africaspectacle.com" className="flex items-center gap-3 transition hover:text-gold-200"><Mail className="h-4 w-4 shrink-0 text-gold-300"/>info@africaspectacle.com</a>
            <a href="tel:+254728538676" className="flex items-center gap-3 transition hover:text-gold-200"><Phone className="h-4 w-4 shrink-0 text-gold-300"/>+254 728 538 676</a>
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-gold-300"/>Headquarters · Kenya</p>
            <Link to="/contact" className="inline-flex border-b border-gold-300/60 pb-1 text-xs font-bold uppercase tracking-[.14em] text-gold-200 hover:text-white">Contact our team</Link>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 pt-6">
        <div className="flex flex-col gap-4 text-[10px] leading-relaxed text-sand-200/45 md:flex-row md:items-start md:justify-between">
          <p className="max-w-5xl">AFRICA SPECTACLE is a Kenyan-founded global brand initiative. The Great Kenya Experience is its inaugural 2027 expression. Kenya Spectacle is planned for 23–25 July 2027; venues, programme and partners remain subject to formal approvals. Registration does not grant entry to a national park, reserve or conservancy. Protected-area access is governed by the relevant authorities, permits, fees, capacity and rules. The Great Migration is shared by Kenya and Tanzania; wildlife movements and river crossings cannot be guaranteed on fixed dates. No government endorsement or partnership is implied.</p>
          <div className="flex shrink-0 gap-5 text-sand-200/65"><Link to="/privacy" className="hover:text-gold-200">Privacy</Link><Link to="/terms" className="hover:text-gold-200">Terms</Link></div>
        </div>
        <p className="mt-5 text-[9px] uppercase tracking-[.12em] text-sand-200/35">© {new Date().getFullYear()} AFRICA SPECTACLE</p>
      </div>
    </div>
  </footer>;
}
