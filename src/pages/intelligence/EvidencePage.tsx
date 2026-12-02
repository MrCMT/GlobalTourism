import { BookOpen, ExternalLink, FlaskConical, History, CircleHelp } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { useEvidence } from '../../hooks/useIntelligence';
import type { EvidenceRecord } from '../../services/intelligence/intelligence';

const STATUS_META: Record<EvidenceRecord['status'], { icon: typeof BookOpen; cls: string; label: string }> = {
  published: { icon: BookOpen, cls: 'bg-savannah-50 border-savannah-200 text-savannah-700', label: 'Published' },
  developing: { icon: FlaskConical, cls: 'bg-gold-50 border-gold-300 text-gold-700', label: 'Developing research' },
  historical: { icon: History, cls: 'bg-earth-50 border-earth-300 text-earth-700', label: 'Historical record' },
};

export function EvidencePage() {
  const { data, isLoading, error, refetch } = useEvidence();

  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="Evidence Library"
        lede="The research, monitoring programmes and assessments behind everything on this platform. Each record names its source organisation, scope and verification status — including where a question is still open."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading ? (
          <LoadingState label="Loading evidence library…" />
        ) : error ? (
          <ErrorState message="The evidence library could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No evidence records published yet"
            description="Evidence records are being catalogued and will appear here with full attribution."
          />
        ) : (
          <div className="space-y-5">
            {data.map((ev) => {
              const meta = STATUS_META[ev.status] ?? STATUS_META.published;
              const Icon = meta.icon;
              return (
                <article
                  key={ev.id}
                  className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-7 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <h2 className="font-serif text-xl text-savannah-900 max-w-xl">
                      {ev.title}
                    </h2>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shrink-0 ${meta.cls}`}>
                      <Icon className="h-3.5 w-3.5" />
                      {meta.label}
                    </span>
                  </div>

                  <p className="text-sm text-charcoal-600">
                    {ev.authors && <span className="font-medium">{ev.authors} · </span>}
                    <span className="text-savannah-700 font-medium">{ev.source_org}</span>
                    {ev.published_on && <span> · {ev.published_on}</span>}
                  </p>

                  <p className="mt-3 text-sm text-charcoal-700 leading-relaxed">{ev.summary}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-savannah-100 pt-4">
                    {ev.scope && (
                      <p className="text-xs text-charcoal-500">
                        <span className="font-semibold uppercase tracking-wider">Scope:</span>{' '}
                        {ev.scope}
                      </p>
                    )}
                    {ev.category && (
                      <p className="text-xs text-charcoal-500">
                        <span className="font-semibold uppercase tracking-wider">Category:</span>{' '}
                        {ev.category}
                      </p>
                    )}
                    {ev.external_url ? (
                      <a
                        href={ev.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-savannah-700 hover:text-gold-700 transition-colors"
                      >
                        View source
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="inline-flex items-center gap-1.5 text-xs text-charcoal-400">
                        <CircleHelp className="h-3.5 w-3.5" />
                        Reference details available on request
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
