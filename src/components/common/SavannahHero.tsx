import { Link } from 'react-router-dom';
import { ArrowRight, Binoculars, Mountain } from 'lucide-react';

export function SavannahHero() {
  return (
    <section className="relative overflow-hidden bg-savannah-950" aria-label="Introduction">
      {/* Cinematic golden-hour scene — replace with campaign photography when available */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_100%,#d4a92e_0%,#a67c62_28%,#5c4a2e_52%,#24331e_78%,#121d0f_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_72%_78%,rgba(236,220,156,0.55),transparent_70%)]" />
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0,220 C180,180 320,240 480,215 C640,190 760,235 920,210 C1080,185 1260,225 1440,200 L1440,320 L0,320 Z"
            fill="#131d0f"
            opacity="0.85"
          />
          <path
            d="M0,260 C220,225 420,270 640,250 C860,230 1060,268 1280,248 C1360,242 1400,248 1440,245 L1440,320 L0,320 Z"
            fill="#0c1409"
          />
          {/* acacia silhouettes */}
          <g fill="#0c1409">
            <path d="M180 232 l26 -2 4 -20 4 20 26 2 -30 6 -2 30 -2 -30 Z" />
            <circle cx="210" cy="205" r="26" opacity="0.9" />
            <path d="M1180 238 l22 -2 3 -16 3 16 22 2 -25 5 -2 24 -2 -24 Z" />
            <circle cx="1205" cy="216" r="20" opacity="0.9" />
          </g>
        </svg>
      </div>

      <div className="relative max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl py-28 sm:py-36 lg:py-44">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-300 mb-5">
            The Great Kenya Migration Experience | 2027
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-sand-50 text-balance">
            The Great Migration
          </h1>
          <p className="mt-5 font-serif text-xl sm:text-2xl text-gold-200/90 font-medium leading-snug">
            One great natural journey. Two countries. An extraordinary ecosystem.
          </p>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-sand-100/85 leading-relaxed">
            Every year, millions of wildebeest and other wildlife move across the Serengeti–Mara
            ecosystem in pursuit of rain and fresh grass. The journey is dynamic — it follows the
            seasons, not a timetable — and Kenya's Maasai Mara is its northern stage.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors"
            >
              <Binoculars className="h-4 w-4" />
              Explore the Migration
            </Link>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full border border-sand-100/40 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-sand-50/10 transition-colors"
            >
              <Mountain className="h-4 w-4" />
              Discover the Ecosystem
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
