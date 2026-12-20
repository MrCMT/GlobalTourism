import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const FOOTER_SECTIONS = [
  { heading: 'The Institution', links: [
    { label: 'About Africa Spectacle', to: '/africa-spectacle' },
    { label: 'Our Founding Story', to: '/founding-story' },
    { label: 'Host Nations', to: '/host-nations' },
    { label: 'National Bids', to: '/host/bid' },
    { label: 'Public Vote', to: '/vote/next-africa-destination' },
  ] },
  { heading: 'Explore Africa', links: [
    { label: 'All Countries', to: '/countries' },
    { label: 'Kenya Country Profile', to: '/countries/kenya' },
    { label: 'Kenya Destinations', to: '/countries/kenya/places' },
    { label: 'Culture & Heritage', to: '/countries/kenya/culture' },
    { label: 'Business & Enterprise', to: '/countries/kenya/business' },
  ] },
  { heading: 'Kenya 2027', links: [
    { label: 'The Kenya Experience', to: '/editions/kenya-2027' },
    { label: 'Programme', to: '/editions/kenya-2027/calendar' },
    { label: 'Attend', to: '/editions/kenya-2027/attend' },
    { label: 'Tickets & Participation', to: '/editions/kenya-2027/tickets' },
    { label: 'Media & Live', to: '/editions/kenya-2027/media' },
    { label: 'Travel & Stay', to: '/editions/kenya-2027/travel' },
  ] },
  { heading: 'Stories & Connect', links: [
    { label: 'Africa Stories', to: '/stories' },
    { label: 'Media Centre', to: '/media' },
    { label: 'MOTHERLAND', to: '/motherland' },
    { label: 'Participation', to: '/participate' },
    { label: 'Partners & Sponsors', to: '/participate/partners' },
    { label: 'Contact', to: '/contact' },
  ] },
];

export function Footer() {
  const { data: organisation } = useOrganisationProfile();
  const primaryEmails = organisation?.contact_emails?.filter(email => email.primary) ?? [];
  const phones = organisation?.phone_numbers?.length
    ? organisation.phone_numbers
    : (organisation?.official_phone ? [{ number: organisation.official_phone, label: 'General enquiries', purpose: 'Organisation contact line' }] : []);

  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-16 -top-16 w-72 opacity-[.045]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1440px] px-5 py-9 sm:px-8 sm:py-10 lg:px-10 lg:py-11">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] lg:gap-x-8 lg:gap-y-6">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <Link to="/" className="inline-flex max-w-full items-center" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="spectacle-logo-glow h-auto w-[142px] max-w-full object-contain sm:w-[150px]" />
          </Link>
          <p className="mt-3 max-w-[15rem] text-[13px] leading-snug text-sand-200/70">THE WORLD COMES TO WITNESS AFRICA.</p>
          {organisation?.profile_tagline && <p className="mt-2 max-w-[17rem] text-xs leading-relaxed text-sand-200/55">{organisation.profile_tagline}</p>}
          <div className="mt-4 space-y-2.5 text-[13px] leading-snug text-sand-200/70">
            {primaryEmails.map(email => <a key={email.address} href={`mailto:${email.address}`} className="flex min-w-0 items-start gap-2.5 transition hover:text-gold-200"><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" /><span className="min-w-0 break-words">{email.address}</span></a>)}
            {phones.map(phone => <a key={phone.number} href={`tel:${phone.number.replace(/[^\\d+]/g, '')}`} className="flex min-w-0 items-start gap-2.5 transition hover:text-gold-200"><Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" /><span className="min-w-0 break-words">{phone.number}</span></a>)}
          </div>
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading} className="min-w-0">
          <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[.13em] text-gold-300">{section.heading}</h3>
          <ul className="space-y-2">
            {section.links.map(link => <li key={link.to} className="min-w-0"><Link to={link.to} className="block text-[13px] leading-[1.45] text-sand-200/75 transition [overflow-wrap:anywhere] hover:text-gold-200">{link.label}</Link></li>)}
          </ul>
        </div>)}
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs leading-relaxed text-sand-200/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AFRICA SPECTACLE</p>
        <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/privacy" className="transition hover:text-gold-200">Privacy</Link>
          <Link to="/terms" className="transition hover:text-gold-200">Terms</Link>
          <Link to="/responsible-tourism" className="transition hover:text-gold-200">Responsible Tourism</Link>
        </nav>
      </div>
    </div>
  </footer>;
}
