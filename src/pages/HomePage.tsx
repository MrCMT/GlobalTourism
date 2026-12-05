import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Landmark,
  Globe,
  Leaf,
  PawPrint,
  Tent,
} from 'lucide-react';
import { EventHero } from '../components/common/EventHero';
import { REVEAL_KEY } from '../components/common/FireworksReveal';
import { SiteWelcome } from '../components/common/SiteWelcome';
import { useState } from 'react';

interface Pillar {
  icon: typeof Landmark;
  title: string;
  body: string;
  to: string;
}

const PILLARS: Pillar[] = [
  {
    icon: PawPrint,
    title: 'Nature, Wildlife & the Great Migration',
    body: 'The Maasai Mara, the wider Serengeti–Mara ecosystem, and the great wildebeest migration that gives the world a reason to look towards Kenya.',
    to: '/migration',
  },
  {
    icon: Globe,
    title: 'Culture, People & National Celebration',
    body: "Kenya's diverse communities, music, art, fashion, food and hospitality — the people at the heart of the experience.",
    to: '/culture',
  },
  {
    icon: Leaf,
    title: 'Food, Agriculture & Economic Opportunity',
    body: 'From tea and coffee landscapes to markets and export — the productive economy the experience connects to the world.',
    to: '/business',
  },
  {
    icon: Landmark,
    title: 'Modern Kenya, Development & Investment',
    body: "Nairobi's skyline, innovation, infrastructure and enterprise — a modern, ambitious economy open for discovery.",
    to: '/business',
  },
  {
    icon: Tent,
    title: 'Destinations, Adventure & Hospitality',
    body: 'Amboseli to the coast, Mount Kenya to the Rift Valley — the wider Kenyan experience beyond the Mara.',
    to: '/discover',
  },
];

const PROGRAMME = [
  { day: 'Friday', title: 'The Great Migration Spectacle', desc: 'Authorised Mara-region experiences, guided wildlife viewing, conservation storytelling and the opening global broadcast.' },
  { day: 'Saturday', title: 'Africa Takes the World Stage', desc: 'The Nairobi flagship festival: culture, music, food, fashion, technology, tourism, agriculture and enterprise.' },
  { day: 'Sunday', title: 'The Great Kenya Celebration', desc: 'County and community showcases, schools, youth, creatives, entrepreneurs, conservation and the national closing celebration.' },
];

export function HomePage() {
  const [showReveal, setShowReveal] = useState(() => {
    try {
      return !window.sessionStorage.getItem(REVEAL_KEY);
    } catch {
      return true;
    }
  });

  return (
    <div>
      {showReveal && (
        <SiteWelcome
          onComplete={() => {
            try {
              window.sessionStorage.setItem(REVEAL_KEY, 'per-session');
            } catch {
              // storage unavailable — replay is acceptable
            }
            setShowReveal(false);
          }}
        />
      )}

      <EventHero />

      {/* Invitation */}
      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-earth-600 mb-3">The invitation</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-savannah-900 text-balance">
            Kenya is ready to welcome the world.
          </h2>
          <p className="mt-5 text-charcoal-700 leading-relaxed">
            The Great Kenya Experience is a three-day national and global celebration of Kenya's
            natural wonders, people, culture, enterprise, food, tourism, investment, creativity,
            communities and future. The Great Migration gives the world a reason to look towards
            Kenya — the wider experience gives people reasons to visit, participate, invest,
            connect and return.
          </p>
        </div>
      </section>

      {/* Five Pillars */}
      <section className="bg-sand-100 py-16 lg:py-20">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.24em] text-earth-600 mb-3">
            One country, five pillars
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-savannah-900 mb-10 max-w-3xl text-balance">
            Kenya is an interconnected national ecosystem — not simply a safari destination.
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <Link
                key={p.title}
                to={p.to}
                className="group flex flex-col rounded-2xl border border-savannah-200/70 bg-white p-7 shadow-sm hover:shadow-lg hover:border-gold-300 transition-all"
              >
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-savannah-50 border border-savannah-200 text-savannah-700 group-hover:bg-gold-100 group-hover:border-gold-300 group-hover:text-gold-700 transition-colors">
                  <p.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-serif text-xl text-savannah-900 mb-2.5">{p.title}</h3>
                <p className="text-sm text-charcoal-600 leading-relaxed flex-1">{p.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-savannah-700 group-hover:text-gold-700 group-hover:gap-2.5 transition-all">
                  Discover
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Programme preview */}
      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <p className="text-xs uppercase tracking-[0.24em] text-earth-600 mb-3">Three days</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-savannah-900 mb-10">
          Friday. Saturday. Sunday.
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {PROGRAMME.map((d) => (
            <div key={d.day} className="rounded-2xl border border-savannah-200 bg-white p-7 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-gold-700 mb-2">{d.day}</p>
              <h3 className="font-serif text-2xl text-savannah-900 mb-3">{d.title}</h3>
              <p className="text-sm text-charcoal-600 leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-charcoal-500">
          All programme elements are proposed and under development. Actual dates, venues and
          participants to be confirmed after formal approval.
        </p>
      </section>

      {/* Closing invitation */}
      <section className="bg-savannah-900">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-4">
            The world is invited
          </p>
          <blockquote className="font-serif text-2xl sm:text-3xl text-sand-50 leading-snug max-w-4xl mx-auto text-balance">
            Come for the spectacle. Discover the country. Meet its people.
          </blockquote>
          <Link
            to="/attend"
            className="mt-8 inline-flex rounded-full bg-gold-400 px-8 py-3.5 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors"
          >
            Join the Experience
          </Link>
        </div>
      </section>
    </div>
  );
}
