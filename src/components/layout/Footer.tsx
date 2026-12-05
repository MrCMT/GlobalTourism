import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const FOOTER_SECTIONS = [
  { heading: 'Discover', links: [{ label: 'The Experience', to: '/experience' }, { label: 'The Migration', to: '/migration' }, { label: 'Discover Kenya', to: '/discover' }, { label: 'Africa in Pictures', to: '/visual-stories' }] },
  { heading: 'Take Part', links: [{ label: 'Join the Experience', to: '/participate' }, { label: 'Book Kenya Spectacle 2027', to: '/book' }, { label: 'Travel & Accommodation', to: '/travel' }, { label: 'Partners & Sponsors', to: '/partners' }] },
  { heading: 'Stories & Information', links: [{ label: 'Motherland Dedication', to: '/motherland' }, { label: 'Media Centre', to: '/media' }, { label: 'Migration Intelligence', to: '/intelligence' }, { label: 'Responsible Tourism', to: '/responsible-tourism' }] },
];

const SOCIALS = [
  { name: 'Facebook', mark: 'f', style: 'bg-[#1877F2] text-white rounded-full font-black text-lg' },
  { name: 'Instagram', mark: '◎', style: 'bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5] text-white rounded-xl font-bold text-xl' },
  { name: 'LinkedIn', mark: 'in', style: 'bg-[#0A66C2] text-white rounded-md font-extrabold text-xs' },
  { name: 'X', mark: '𝕏', style: 'bg-black text-white rounded-full font-bold text-base border border-white/25' },
  { name: 'YouTube', mark: '▶', style: 'bg-[#FF0033] text-white rounded-lg font-black text-xs' },
];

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
              {SOCIALS.map(social => <a key={social.name} href="#" onClick={event => event.preventDefault()} aria-label={`${social.name} profile coming soon`} title={`${social.name} — profile coming soon`} className={`flex h-9 w-9 items-center justify-center transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-200 ${social.style}`}><span aria-hidden="true">{social.mark}</span></a>)}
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
