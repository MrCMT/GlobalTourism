import { Mountain, ShieldAlert, FileText } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { useHabitatsThreats } from '../../hooks/useIntelligence';
import type { HabitatThreat } from '../../services/intelligence/intelligence';

function Card({ item }: { item: HabitatThreat }) {
  const isHabitat = item.kind === 'habitat';
  return (
    <article
      className={`rounded-2xl border p-6 sm:p-7 shadow-sm ${
        isHabitat ? 'border-savannah-200 bg-white' : 'border-earth-300 bg-earth-50/60'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h2 className="font-serif text-xl text-savannah-900">{item.name}</h2>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shrink-0 ${
            isHabitat
              ? 'bg-savannah-50 border-savannah-200 text-savannah-700'
              : 'bg-earth-100 border-earth-300 text-earth-700'
          }`}
        >
          {isHabitat ? <Mountain className="h-3.5 w-3.5" /> : <ShieldAlert className="h-3.5 w-3.5" />}
          {isHabitat ? 'Habitat node' : 'Threat'}
        </span>
      </div>

      {item.region && (
        <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 mb-2">
          {item.region}
        </p>
      )}

      <p className="text-sm text-charcoal-700 leading-relaxed">{item.summary}</p>

      {item.evidence_note && (
        <div className="mt-4 flex gap-2.5 border-t border-savannah-100 pt-4">
          <FileText className="h-4 w-4 text-savannah-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-savannah-700 mb-1">
              What the evidence says
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed">{item.evidence_note}</p>
            {item.source_attribution && (
              <p className="mt-2 text-xs text-charcoal-500 italic leading-relaxed">
                Source: {item.source_attribution}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function HabitatsThreatsPage() {
  const { data, isLoading, error, refetch } = useHabitatsThreats();

  const habitats = data?.filter((d) => d.kind === 'habitat') ?? [];
  const threats = data?.filter((d) => d.kind === 'threat') ?? [];

  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="Habitats & Threats"
        lede="The migration is only as healthy as the land it crosses. These are the habitat nodes that sustain the journey — and the documented threats that could unmake it, each paired with what the evidence actually says."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading ? (
          <LoadingState label="Loading habitat and threat intelligence…" />
        ) : error ? (
          <ErrorState message="Habitat and threat intelligence could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No entries published yet"
            description="No reviewed habitat or threat entries are currently available in the public intelligence library. Published entries will include their evidence and source attribution."
          />
        ) : (
          <>
            <h2 className="font-serif text-2xl sm:text-3xl text-savannah-900 mb-6">
              Habitat nodes
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {habitats.map((h) => (
                <Card key={h.id} item={h} />
              ))}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-savannah-900 mt-14 mb-6">
              Threats
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {threats.map((t) => (
                <Card key={t.id} item={t} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
