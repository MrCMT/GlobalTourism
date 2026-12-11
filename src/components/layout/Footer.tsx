import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const FOOTER_SECTIONS = [
  { heading: 'AFRICA SPECTACLE', links: [
    { label: 'The Vision & Programme', to: '/africa-spectacle#vision' },
    { label: 'The Editions', to: '/africa-spectacle#editions' },
    { label: 'Host Nations', to: '/africa-spectacle#hosts' },
    { label: 'The Global Spotlight', to: '/africa-spectacle#spotlight' },
    { label: 'Explore Africa', to: '/africa-spectacle#explore' },
    { label: 'The Legacy', to: '/africa-spectacle#legacy' },
    { label: 'The Next Chapter', to: '/africa-spectacle#next-chapter' },
    { label: 'The World Chooses · Vote', to: '/vote/next-africa-destination?open=1' },
    { label: 'Bid to Host · National Governments', to: '/host/bid' },
  ] },
  { heading: 'The Story', links: [
    { label: 'Founding Story', to: '/founding-story' },
    { label: 'The Kenya Experience', to: '/experience' },
    { label: 'The Great Migration', to: '/migration' },
    { label: 'Motherland', to: '/motherland' },
    { label: 'Visual Stories', to: '/visual-stories' },
  ] },
  { heading: 'Explore Kenya', links: [
    { label: 'Destinations', to: '/discover' },
    { label: 'Culture & Food', to: '/culture' },
    { label: 'Business & Enterprise', to: '/business' },
    { label: 'Migration Intelligence', to: '/intelligence' },
    { label: 'Responsible Tourism', to: '/responsible-tourism' },
  ] },
  { heading: 'Attend & Engage', links: [
    { label: 'Three-day Calendar', to: '/calendar' },
    { label: 'Attend the Experience', to: '/attend' },
    { label: 'Registration Request', to: '/book' },
    { label: 'Travel Information', to: '/travel' },
    { label: 'Participation & Partnerships', to: '/participate' },
    { label: 'Media Centre', to: '/media' },
  ] },
];

export function Footer() {
  const { data: organisation } = useOrganisationProfile();
  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-20 -top-20 w-96 opacity-[.06]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-2"><Link to="/" className="inline-flex items-center" aria-label="Africa Spectacle home"><img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="spectacle-logo-glow h-auto w-[190px] max-w-full object-contain" /></Link><p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-200/65">THE WORLD COMES TO WITNESS AFRICA.</p>{organisation?.profile_tagline && <p className="mt-3 max-w-xs text-xs leading-relaxed text-sand-200/50">{organisation.profile_tagline}</p>}</div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading} className="lg:col-span-2"><h3 className="mb-4 text-[11px] font-extrabold uppercase tracking-[.16em] text-gold-300">{section.heading}</h3><ul className="space-y-3">{section.links.map(link => <li key={link.to}><Link to={link.to} className="text-sm leading-relaxed text-sand-200/75 transition hover:text-gold-200">{link.label}</Link></li>)}</ul></div>)}
        <div className="lg:col-span-2"><h3 className="mb-4 text-[11px] font-extrabold uppercase tracking-[.16em] text-gold-300">Contact</h3><div className="space-y-4 text-sm text-sand-200/75">
          {organisation?.contact_emails?.filter(email => email.primary).map(email => <a key={email.address} href={`mailto:${email.address}`} className="flex items-center gap-3 transition hover:text-gold-200"><Mail className="h-4 w-4 shrink-0 text-gold-300"/>{email.address}</a>)}
          {(organisation?.phone_numbers?.length ? organisation.phone_numbers : (organisation?.official_phone ? [{ number: organisation.official_phone, label: 'General enquiries', purpose: 'Organisation contact line' }] : [])).map(phone => <a key={phone.number} href={`tel:${phone.number.replace(/[^\\d+]/g, '')}`} className="flex items-center gap-3 transition hover:text-gold-200"><Phone className="h-4 w-4 shrink-0 text-gold-300"/>{phone.number}<span className="ml-2 text-xs text-sand-200/45">{phone.label}</span></a>)}
          <Link to="/contact" className="inline-flex border-b border-gold-300/60 pb-1 text-xs font-bold uppercase tracking-[.14em] text-gold-200 hover:text-white">Contact our team</Link>
        </div></div>
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-sand-200/55 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} AFRICA SPECTACLE</p><div className="flex flex-wrap gap-x-5 gap-y-3"><Link to="/privacy" className="hover:text-gold-200">Privacy</Link><Link to="/terms" className="hover:text-gold-200">Terms</Link><Link to="/responsible-tourism" className="hover:text-gold-200">Responsible Tourism</Link><Link to="/contact" className="hover:text-gold-200">Contact</Link></div></div>
    </div>
  </footer>;
}
