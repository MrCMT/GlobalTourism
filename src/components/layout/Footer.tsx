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
  ] },
];

export function Footer() {
  const { data: organisation } = useOrganisationProfile();
  const primaryEmails = organisation?.contact_emails?.filter(email => email.primary) ?? [];
  const phones = organisation?.phone_numbers?.length
    ? organisation.phone_numbers
    : (organisation?.official_phone ? [{ number: organisation.official_phone, label: 'General enquiries', purpose: 'Organisation contact line' }] : []);

  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-14 -top-14 w-56 opacity-[.04]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1600px] px-5 py-7 sm:px-7 sm:py-8 lg:px-9 lg:py-9">
      <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-[1.05fr_1fr_1fr_1fr_1.15fr_1fr] lg:gap-x-5 lg:gap-y-5">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <Link to="/" className="inline-flex max-w-full items-center" aria-label="Africa Spectacle home">
            <img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="spectacle-logo-glow h-auto w-[112px] max-w-full object-contain sm:w-[120px]" />
          </Link>
          <p className="mt-2 max-w-[13rem] font-serif text-[15px] leading-snug text-[#e5c579]">Africa is the story.</p>
          {organisation?.profile_tagline && <p className="mt-1.5 max-w-[14rem] text-[11px] leading-relaxed text-sand-200/55">{organisation.profile_tagline}</p>}
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading} className="min-w-0">
          <h3 className="mb-2.5 text-[9px] font-bold uppercase tracking-[.13em] text-gold-300">{section.heading}</h3>
          <ul className="space-y-1.5">
            {section.links.map(link => <li key={link.to} className="min-w-0"><Link to={link.to} className="block text-[11px] leading-[1.45] text-sand-200/75 transition [overflow-wrap:anywhere] hover:text-gold-200">{link.label}</Link></li>)}
          </ul>
        </div>)}
        <div className="min-w-0">
          <h3 className="mb-2.5 text-[9px] font-bold uppercase tracking-[.13em] text-gold-300">Contact</h3>
          <ul className="space-y-2 text-[11px] leading-[1.45] text-sand-200/75">
            <li><Link to="/contact" className="transition hover:text-gold-200">Contact office</Link></li>
            {primaryEmails.map(email => <li key={email.address}><a href={`mailto:${email.address}`} className="flex min-w-0 items-start gap-1.5 transition hover:text-gold-200"><Mail className="mt-0.5 h-3 w-3 shrink-0 text-gold-300" /><span className="min-w-0 break-words">{email.address}</span></a></li>)}
            {phones.map(phone => <li key={phone.number}><a href={`tel:${phone.number.replace(/[^\\d+]/g, '')}`} className="flex min-w-0 items-start gap-1.5 transition hover:text-gold-200"><Phone className="mt-0.5 h-3 w-3 shrink-0 text-gold-300" /><span className="min-w-0 break-words">{phone.number}</span></a></li>)}
          </ul>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-4 text-[10px] leading-relaxed text-sand-200/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AFRICA SPECTACLE</p>
        <nav aria-label="Legal links" className="flex flex-wrap gap-x-4 gap-y-1.5">
          <Link to="/privacy" className="transition hover:text-gold-200">Privacy</Link>
          <Link to="/terms" className="transition hover:text-gold-200">Terms</Link>
          <Link to="/responsible-tourism" className="transition hover:text-gold-200">Responsible Tourism</Link>
        </nav>
      </div>
    </div>
  </footer>;
}
