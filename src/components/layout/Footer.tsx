import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const FOOTER_SECTIONS = [
  { heading: 'Discover', links: [{ label: 'Founding Story', to: '/founding-story' }, { label: 'The Experience', to: '/experience' }, { label: 'The Migration', to: '/migration' }, { label: 'Discover Kenya', to: '/discover' }, { label: 'Africa in Pictures', to: '/visual-stories' }] },
  { heading: 'Take Part', links: [{ label: 'Calendar · July 2027', to: '/calendar' }, { label: 'Join the Experience', to: '/participate' }, { label: 'Book Kenya Spectacle 2027', to: '/book' }, { label: 'Travel & Accommodation', to: '/travel' }, { label: 'Partners & Sponsors', to: '/partners' }] },
  { heading: 'Stories & Information', links: [{ label: 'Motherland Dedication', to: '/motherland' }, { label: 'Media Centre', to: '/media' }, { label: 'Migration Intelligence', to: '/intelligence' }, { label: 'Responsible Tourism', to: '/responsible-tourism' }] },
];

export function Footer() {
  const { data: organisation } = useOrganisationProfile();
  return <footer className="relative overflow-hidden border-t border-gold-300/20 bg-[#080b08] text-sand-100">
    <div className="pointer-events-none absolute -right-20 -top-20 w-96 opacity-[.06]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
    <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-10 lg:px-16">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-center" aria-label="Africa Spectacle home"><img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="spectacle-logo-glow h-auto w-[190px] max-w-full object-contain" /></Link>
          {organisation?.profile_tagline && <p className="mt-5 max-w-xs text-xs leading-relaxed text-sand-200/55">{organisation.profile_tagline}</p>}
        </div>
        {FOOTER_SECTIONS.map(section => <div key={section.heading}><h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">{section.heading}</h3><ul className="space-y-3">{section.links.map(link => <li key={link.to}><Link to={link.to} className="text-sm text-sand-200/70 transition hover:text-gold-200">{link.label}</Link></li>)}</ul></div>)}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-gold-300">Contact</h3>
          <div className="space-y-4 text-sm text-sand-200/75">
            {organisation?.contact_emails?.filter(email => email.primary).map(email => <a key={email.address} href={`mailto:${email.address}`} className="flex items-center gap-3 transition hover:text-gold-200"><Mail className="h-4 w-4 shrink-0 text-gold-300"/>{email.address}</a>)}
            {(organisation?.phone_numbers?.length ? organisation.phone_numbers : (organisation?.official_phone ? [{ number: organisation.official_phone, label: 'General enquiries', purpose: 'Organisation contact line' }] : [])).map(phone => <a key={phone.number} href={`tel:${phone.number.replace(/[^\d+]/g, '')}`} className="flex items-center gap-3 transition hover:text-gold-200"><Phone className="h-4 w-4 shrink-0 text-gold-300"/>{phone.number}<span className="ml-2 text-xs text-sand-200/45">{phone.label}</span></a>)}
            {(organisation?.physical_address || organisation?.postal_address) && <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300"/><span>{organisation.physical_address}{organisation.postal_address && <><br/><span className="text-[10px] text-sand-200/45">{organisation.postal_address}</span></>}</span></p>}
            {organisation && Object.entries(organisation.social_links ?? {}).filter(([, url]) => typeof url === 'string' && (url.trim().startsWith('https://') || url.trim().startsWith('http://'))).length > 0 && <div className="flex flex-wrap gap-3">{Object.entries(organisation.social_links).filter(([, url]) => typeof url === 'string' && (url.trim().startsWith('https://') || url.trim().startsWith('http://'))).map(([platform, url]) => <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="text-xs capitalize text-sand-200/65 transition hover:text-gold-200">{platform}</a>)}</div>}
            <Link to="/contact" className="inline-flex border-b border-gold-300/60 pb-1 text-xs font-bold uppercase tracking-[.14em] text-gold-200 hover:text-white">Contact our team</Link>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[10px] text-sand-200/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AFRICA SPECTACLE</p>
        <div className="flex gap-5"><Link to="/privacy" className="hover:text-gold-200">Privacy</Link><Link to="/terms" className="hover:text-gold-200">Terms</Link><Link to="/responsible-tourism" className="hover:text-gold-200">Responsible Tourism</Link></div>
      </div>
    </div>
  </footer>;
}
