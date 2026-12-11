import { BadgeCheck, Clock, XCircle, Eye, EyeOff } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { useAuth } from '../../hooks/useAuth';
import { useMyObservations } from '../../hooks/useObservations';
import type { Observation, ObservationStatus } from '../../services/observations/observations';

const STATUS_META: Record<ObservationStatus, { icon: typeof Clock; cls: string; label: string; blurb: string }> = {
  submitted: {
    icon: Clock,
    cls: 'bg-gold-50 border-gold-300 text-gold-700',
    label: 'Submitted',
    blurb: 'Waiting to enter review.',
  },
  under_review: {
    icon: Eye,
    cls: 'bg-earth-50 border-earth-300 text-earth-700',
    label: 'Under review',
    blurb: 'A reviewer is assessing this report.',
  },
  verified: {
    icon: BadgeCheck,
    cls: 'bg-savannah-50 border-savannah-200 text-savannah-700',
    label: 'Verified',
    blurb: 'Confirmed by a reviewer.',
  },
  rejected: {
    icon: XCircle,
    cls: 'bg-charcoal-100 border-charcoal-300 text-charcoal-600',
    label: 'Rejected',
    blurb: 'Not accepted for publication.',
  },
};

function ObservationRow({ obs, publicVisible }: { obs: Observation; publicVisible: boolean }) {
  const meta = STATUS_META[obs.status];
  const Icon = meta.icon;
  return (
    <article className="rounded-xl border border-savannah-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <h3 className="font-serif text-lg text-savannah-900">{obs.species_text}</h3>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.cls}`}>
            <Icon className="h-3.5 w-3.5" />
            {meta.label}
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs text-charcoal-500"
            title={publicVisible ? 'Publicly visible' : 'Not publicly visible'}
          >
            {publicVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {publicVisible ? 'Public' : 'Private'}
          </span>
        </div>
      </div>
      <p className="text-sm text-charcoal-600">
        Observed on {obs.observed_on} · {obs.location_text}
        {obs.group_size ? ` · est. ${obs.group_size}` : ''}
      </p>
      {obs.description && (
        <p className="mt-2 text-sm text-charcoal-700 leading-relaxed line-clamp-3">{obs.description}</p>
      )}
      {obs.status === 'rejected' && obs.review_notes && (
        <p className="mt-3 rounded-lg bg-charcoal-50 border border-charcoal-200 p-3 text-xs text-charcoal-600 leading-relaxed">
          <span className="font-semibold">Reviewer notes:</span> {obs.review_notes}
        </p>
      )}
      <p className="mt-3 text-xs text-charcoal-400">{meta.blurb}</p>
    </article>
  );
}

export function MyObservationsPage() {
  const { session, loading: authLoading } = useAuth();
  const { data, isLoading, error, refetch } = useMyObservations(!!session, session?.user.id);

  if (authLoading) return <LoadingState label="Checking your session…" />;

  if (!session) {
    return (
      <div>
        <PageHeader eyebrow="Participate" title="My Observations" />
        <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl rounded-2xl border border-savannah-200 bg-white p-8 shadow-sm">
            <p className="text-charcoal-700 leading-relaxed mb-6">
              Sign in to see the observations you have submitted and where each one sits in the
              review process.
            </p>
            <a
              href="/auth/sign-in"
              className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors"
            >
              Sign in
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Participate"
        title="My Observations"
        lede="Every observation you have submitted, with its current place in the review pipeline. Only verified observations marked public appear on the public observations page."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading ? (
          <LoadingState label="Loading your observations…" />
        ) : error ? (
          <ErrorState message="Your observations could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No observations yet"
            description="When you submit your first observation it will appear here with its review status."
          />
        ) : (
          <div className="max-w-3xl space-y-5">
            {data.map((obs) => (
              <ObservationRow key={obs.id} obs={obs} publicVisible={obs.is_public && obs.status === 'verified'} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
