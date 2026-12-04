import { Link } from 'react-router-dom';
import { Feather, Mail, MapPin, ExternalLink } from 'lucide-react';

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
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-400/15 border border-gold-400/40">
                <Feather className="h-4.5 w-4.5 text-gold-300" strokeWidth={1.75} />
              </span>
              <span className="font-serif text-base font-semibold text-sand-50">
                Great Kenya Experience
              </span>
            </div>
            <p className="text-sm text-sand-200/80 leading-relaxed">
              A three-day national and global celebration of Kenya's natural wonders, people,
              culture, enterprise and future. The world is invited.
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              <h3 className="text-xs uppercase tracking-[0.18em] text-gold-300 mb-3">
                {section.heading}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-sand-200/80 hover:text-gold-200 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-savannah-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm text-sand-200/70">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4" /> Contact details coming with the campaign launch
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> Nairobi, Kenya
            </span>
          </div>
          <div className="flex gap-5 text-sm text-sand-200/70">
            <Link to="/privacy" className="hover:text-gold-200 transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-gold-200 transition-colors">
              Terms
            </Link>
            <Link to="/responsible-tourism" className="hover:text-gold-200 transition-colors">
              Responsible Tourism
            </Link>
          </div>
        </div>

        <p className="mt-6 text-xs text-sand-200/50 leading-relaxed">
          Africa Spectacle — The Great Kenya Experience, Inaugural 2027. An independent initiative
          under development; event dates and programme elements are subject to formal approval.
          Registration is not permission to enter any national park, reserve or conservancy —
          protected-area access remains subject to the relevant authorities, permits, fees and
          rules. This platform is not affiliated with any government body, and no partnership is
          implied by any organisation named or referenced.{' '}
          <a
            href="https://www.maptiler.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-gold-200"
          >
            Map data <ExternalLink className="h-3 w-3" />
          </a>
        </p>
      </div>
    </footer>
  );
}
