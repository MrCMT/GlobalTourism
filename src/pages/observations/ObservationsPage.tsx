import { Link } from 'react-router-dom';
import { BadgeCheck, ArrowRight, Info } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { usePublicObservations } from '../../hooks/useObservations';
import type { Observation } from '../../services/observations/observations';

function ObservationCard({ obs }: { obs: Observation }) {
  return (
    <article className="rounded-2xl border border-savannah-200 bg-white p-6 shadow-sm flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 className="font-serif text-xl text-savannah-900">{obs.species_text}</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-savannah-200 bg-savannah-50 px-2.5 py-0.5 text-xs font-semibold text-savannah-700 shrink-0">
          <BadgeCheck className="h-3.5 w-3.5" />
          Verified
        </span>
      </div>
      <p className="text-sm font-medium text-charcoal-600 mb-3">
        Observed on {obs.observed_on} · {obs.location_text}
        {obs.group_size ? ` · est. ${obs.group_size}` : ''}
      </p>
      {obs.description && (
        <p className="text-sm text-charcoal-700 leading-relaxed line-clamp-4">{obs.description}</p>
      )}
      {obs.photo_url && (
        <a
          href={obs.photo_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-xs font-semibold text-savannah-700 hover:text-gold-700 transition-colors"
        >
          View submitted photo
        </a>
      )}
      <p className="mt-4 text-xs text-charcoal-400 pt-3 border-t border-savannah-100">
        Reviewed and verified before publication.
      </p>
    </article>
  );
}

export function ObservationsPage() {
  const { data, isLoading, error, refetch } = usePublicObservations();

  return (
    <div>
      <PageHeader
        eyebrow="Observations"
        title="Verified Observations"
        lede="Community-reported wildlife sightings, published only after review. Every card here was submitted by a signed-in contributor and verified by a reviewer — nothing unreviewed appears on this page."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-10 flex gap-3 rounded-xl border border-savannah-200 bg-savannah-50 p-4">
          <Info className="h-5 w-5 text-savannah-700 shrink-0 mt-0.5" />
          <p className="text-sm text-charcoal-700 leading-relaxed">
            This feed is intentionally cautious: an observation appears here only after it has
            been reviewed and verified. If a sighting you submitted is not shown, it is still in
            the pipeline — you can follow it on{' '}
            <Link to="/participate/my-observations" className="font-semibold text-savannah-700 hover:text-gold-700">
              your observations page
            </Link>.
          </p>
        </div>

        <div className="mb-10 flex justify-center">
          <Link
            to="/participate/observe"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors"
          >
            Submit your own observation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <LoadingState label="Loading verified observations…" />
        ) : error ? (
          <ErrorState message="Verified observations could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No verified observations yet"
            description="No community observations have been verified for publication yet. Submit an observation to contribute to the review process."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((obs) => (
              <ObservationCard key={obs.id} obs={obs} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
