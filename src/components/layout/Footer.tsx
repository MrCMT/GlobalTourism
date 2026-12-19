import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const FOOTER_SECTIONS = [
  { heading: 'AFRICA SPECTACLE', links: [
    { label: 'Institutional Overview', to: '/africa-spectacle' },
    { label: 'Founding Declaration', to: '/founding-story' },
    { label: 'Host Nations & Bids', to: '/host-nations' },
    { label: 'Authorised National Bid Channel', to: '/host/bid' },
    { label: 'The World Chooses · Vote', to: '/vote/next-africa-destination' },
  ] },
  { heading: 'Countries', links: [
    { label: 'All African Countries', to: '/countries' },
    { label: 'Kenya · Country Profile', to: '/countries/kenya' },
    { label: 'The Great Migration', to: '/countries/kenya/living-planet/great-migration' },
    { label: 'Kenya Destinations', to: '/countries/kenya/places' },
    { label: 'Culture & Heritage', to: '/countries/kenya/culture' },
    { label: 'Business & Enterprise', to: '/countries/kenya/business' },
  ] },
  { heading: 'Editions & Events', links: [
    { label: 'Global Editions Calendar', to: '/editions' },
    { label: 'THE KENYA EXPERIENCE 2027', to: '/editions/kenya-2027' },
    { label: 'Three-day Calendar', to: '/editions/kenya-2027/calendar' },
    { label: 'Kenya 2027 Media & Live', to: '/editions/kenya-2027/media' },
    { label: 'Attend the Experience', to: '/editions/kenya-2027/attend' },
    { label: 'Tickets & Participation', to: '/editions/kenya-2027/tickets' },
    { label: 'Attendance Request Information', to: '/editions/kenya-2027/register' },
    { label: 'Travel & Stay', to: '/editions/kenya-2027/travel' },
  ] },
  { heading: 'Stories & Participation', links: [
    { label: 'Africa Stories', to: '/stories' },
    { label: 'Media Centre', to: '/media' },
    { label: 'MOTHERLAND', to: '/motherland' },
    { label: 'Participation Pathways', to: '/participate' },
    { label: 'Partners & Sponsors', to: '/participate/partners' },
    { label: 'Contact', to: '/contact' },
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
