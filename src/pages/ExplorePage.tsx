import { Link } from 'react-router-dom';
import { AlertTriangle, Clock, Map as MapIcon } from 'lucide-react';
import { MigrationMap } from '../components/maps/MigrationMap';
import { PageHeader } from '../components/common/PageHeader';

export function ExplorePage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Great Wildebeest Migration · Serengeti–Mara ecosystem"
        title="A living journey shaped by rain, grass and water"
        lede="The Great Wildebeest Migration is a vast, seasonal movement across the connected Serengeti–Mara ecosystem. Explore its broad annual patterns and the Kenyan chapter in the Maasai Mara."
      />

      <section className="mx-auto max-w-[1312px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <MigrationMap />

        <div className="mt-6 flex gap-3 rounded-xl border border-gold-300/60 bg-gold-50 p-4 sm:p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-charcoal-700">
            <strong className="text-savannah-900">About this map.</strong> Geographic features are
            shown for orientation. Shaded zones represent indicative seasonal patterns based on
            historical knowledge; they do not show the current location of individual herds. This
            is not live tracking. Migration timing and river crossings vary with ecological
            conditions and cannot be guaranteed for a particular date.
          </p>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-savannah-200 bg-white p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="flex items-start gap-3">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-savannah-700" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl leading-tight text-savannah-900">Understand the annual migration cycle</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal-600">
                Explore the five broad seasonal phases, the influence of rainfall and why herd
                movements cannot be predicted for a fixed date. The detailed cycle has one
                dedicated reference page.
              </p>
            </div>
          </div>
          <Link
            to="/intelligence/cycle"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-800 transition-colors hover:bg-savannah-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
          >
            Explore the annual cycle
            <Clock className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-savannah-900 p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-2xl text-sand-50">Migration Intelligence</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-sand-100/80">
              Explore species profiles, sourced population estimates, threat assessments and the
              evidence informing our understanding of this ecosystem.
            </p>
          </div>
          <Link
            to="/intelligence"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 transition-colors hover:bg-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-200"
          >
            <MapIcon className="h-4 w-4" aria-hidden="true" />
            Open Intelligence Centre
          </Link>
        </div>
      </section>
    </div>
  );
}
