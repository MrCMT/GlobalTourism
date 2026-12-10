import { Link } from 'react-router-dom';
import { AlertTriangle, Clock, Map as MapIcon } from 'lucide-react';
import { MigrationMap } from '../components/maps/MigrationMap';
import { MIGRATION_PHASES } from '../data/ecosystem';

export function ExplorePage() {
  return (
    <div>
      <section className="bg-savannah-900">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-3">
            Explore the Migration
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-sand-50 text-balance max-w-3xl">
            The seasonal journey of the Serengeti–Mara migration
          </h1>
          <p className="mt-5 max-w-2xl text-sand-100/85 leading-relaxed">
            Explore the shared Serengeti–Mara ecosystem and the broad seasonal patterns of the Great
            Wildebeest Migration. Select a phase to understand how rainfall, pasture and water
            shape this annual movement.
          </p>
        </div>
      </section>

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <MigrationMap />

        <div className="mt-6 rounded-xl border border-gold-300/60 bg-gold-50 p-4 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
          <p className="text-sm text-charcoal-700 leading-relaxed">
            <strong className="text-savannah-900">How to read this map.</strong> Established
            geography (reserves, rivers) is drawn approximately for orientation. The shaded
            seasonal zones are <em>indicative patterns based on historical science</em> — they show
            where the herds typically are at a given time of year, not where any specific herd is
            now. This is not live tracking, and no platform should claim it is.
          </p>
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-2.5 mb-8">
            <Clock className="h-5 w-5 text-savannah-700" />
            <h2 className="font-serif text-2xl sm:text-3xl text-savannah-900">
              The annual cycle, season by season
            </h2>
          </div>

          <ol className="relative border-l-2 border-savannah-200 ml-3 space-y-10">
            {MIGRATION_PHASES.map((phase) => (
              <li key={phase.id} className="ml-6">
                <span className="absolute -left-[9px] mt-1.5 flex h-4 w-4 rounded-full border-2 border-gold-400 bg-sand-50" />
                <h3 className="font-serif text-xl text-savannah-900">
                  {phase.name}
                  <span className="ml-3 text-sm font-sans font-medium text-earth-600">
                    {phase.months}
                  </span>
                </h3>
                <p className="mt-2 text-sm text-charcoal-600 leading-relaxed max-w-2xl">
                  {phase.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 rounded-2xl bg-savannah-900 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl text-sand-50">Go deeper</h2>
            <p className="mt-2 text-sm text-sand-100/80 max-w-xl">
              The Migration Intelligence Centre carries species profiles, sourced population
              estimates, threat assessments and the scientific evidence library behind this story.
            </p>
          </div>
          <Link
            to="/intelligence"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors shrink-0"
          >
            <MapIcon className="h-4 w-4" />
            Open the Intelligence Centre
          </Link>
        </div>
      </section>
    </div>
  );
}
