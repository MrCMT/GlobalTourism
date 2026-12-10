import { Bird, Compass, Users } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { useSpecies } from '../../hooks/useIntelligence';
import type { Species } from '../../services/intelligence/intelligence';

const CATEGORY_META: Record<Species['category'], { label: string; icon: typeof Bird; cls: string }> = {
  'migratory-herd': { label: 'Migratory herd', icon: Compass, cls: 'bg-gold-50 border-gold-300 text-gold-700' },
  'seasonal-grazer': { label: 'Seasonal grazer', icon: Bird, cls: 'bg-earth-50 border-earth-300 text-earth-700' },
  predator: { label: 'Predator', icon: Bird, cls: 'bg-earth-50 border-earth-300 text-earth-700' },
  resident: { label: 'Resident', icon: Users, cls: 'bg-savannah-50 border-savannah-200 text-savannah-700' },
};

export function SpeciesPage() {
  const { data, isLoading, error, refetch } = useSpecies();

  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="Species Intelligence"
        lede="The wildlife of the Serengeti–Mara ecosystem, with common and scientific names, ecological role and — where a credible figure exists — sourced population context. Where no reliable census exists, that is stated instead of a number being invented."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading ? (
          <LoadingState label="Loading species intelligence…" />
        ) : error ? (
          <ErrorState message="Species intelligence could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No species published yet"
            description="Species profiles are being prepared and will appear here with full sourcing."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {data.map((sp) => {
              const meta = CATEGORY_META[sp.category];
              const Icon = meta.icon;
              return (
                <article
                  key={sp.id}
                  className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-7 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h2 className="font-serif text-2xl text-savannah-900">{sp.common_name}</h2>
                      <p className="text-sm italic text-charcoal-500 mt-0.5">
                        {sp.scientific_name}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shrink-0 ${meta.cls}`}>
                      <Icon className="h-3.5 w-3.5" />
                      {meta.label}
                    </span>
                  </div>

                  <p className="text-sm text-charcoal-700 leading-relaxed">{sp.summary}</p>

                  {sp.migration_role && (
                    <div className="mt-4 rounded-lg bg-savannah-50 border border-savannah-100 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-savannah-700 mb-1">
                        Role in the migration
                      </p>
                      <p className="text-sm text-charcoal-700 leading-relaxed">{sp.migration_role}</p>
                    </div>
                  )}

                  {sp.evidence_note && (
                    <div className="mt-4 border-t border-savannah-100 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-earth-700 mb-1">
                        Evidence & context
                      </p>
                      <p className="text-sm text-charcoal-700 leading-relaxed">{sp.evidence_note}</p>
                      {sp.source_name && (
                        <p className="mt-2 text-xs text-charcoal-500 italic leading-relaxed">
                          Source: {sp.source_name}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
