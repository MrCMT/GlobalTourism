import { Link } from 'react-router-dom';
import { Mail, MapPin, ExternalLink } from 'lucide-react';

const FOOTER_SECTIONS: { heading: string; links: { label: string; to: string }[] }[] = [
  {
    heading: 'The Experience',
    links: [
      { label: 'The Great Experience', to: '/experience' },
      { label: 'The Great Migration', to: '/migration' },
      { label: 'Discover Kenya', to: '/discover' },
      { label: 'Culture & Food', to: '/culture' },
    ],
  },
  {
    heading: 'Opportunity & Travel',
    links: [
      { label: 'Business & Opportunities', to: '/business' },
      { label: 'Travel & Stay', to: '/travel' },
      { label: 'Attend', to: '/attend' },
      { label: 'Partners', to: '/partners' },
    ],
  },
  {
    heading: 'Media & Participation',
    links: [
      { label: 'Media & Updates', to: '/media' },
      { label: 'Migration Intelligence', to: '/intelligence' },
      { label: 'Submit an Observation', to: '/participate/observe' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-savannah-950 text-sand-100">
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="max-w-sm lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <img src="/africa-spectacle-mark.svg" alt="Africa Spectacle" className="h-12 w-12" />
              <span className="leading-tight">
                <span className="block font-serif text-base font-semibold tracking-[0.08em] text-sand-50">AFRICA SPECTACLE</span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-sand-200/70">The Great Kenya Experience · 2027</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-sand-200/80">
              Come for the spectacle. Discover a country of extraordinary possibilities. A national and global celebration of Kenya's wildlife, people, culture, enterprise and future.
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              <h3 className="mb-3 text-xs uppercase tracking-[0.18em] text-gold-300">{section.heading}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link to={link.to} className="text-sm text-sand-200/80 transition-colors hover:text-gold-200">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-savannah-800 pt-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-3 text-sm text-sand-200/70 sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-1.5"><Mail className="h-4 w-4" /> Contact details announced with launch</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Kenya</span>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-sand-200/70">
            <Link to="/privacy" className="transition-colors hover:text-gold-200">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-gold-200">Terms</Link>
            <Link to="/responsible-tourism" className="transition-colors hover:text-gold-200">Responsible Tourism</Link>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-sand-200/50">
          Africa Spectacle — The Great Kenya Experience, Inaugural 2027. An independent initiative under development; event dates and programme elements remain subject to formal approval. Registration is not permission to enter any national park, reserve or conservancy. Protected-area access remains subject to the relevant authorities, permits, fees, capacity and rules. The Great Migration is a shared Serengeti–Mara ecosystem across Kenya and Tanzania; wildlife movements and river crossings cannot be guaranteed to a fixed date. No government endorsement or partnership is implied.
          {' '}Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-gold-200">OpenStreetMap contributors <ExternalLink className="h-3 w-3" /></a>.
        </p>
      </div>
    </footer>
  );
}
