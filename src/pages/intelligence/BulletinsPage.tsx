import { BadgeCheck, History, FlaskConical, Clock } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/States';
import { useBulletins } from '../../hooks/useIntelligence';
import type { Bulletin } from '../../services/intelligence/intelligence';

const STATUS_META: Record<Bulletin['status'], { icon: typeof BadgeCheck; cls: string; label: string }> = {
  verified: { icon: BadgeCheck, cls: 'bg-savannah-50 border-savannah-200 text-savannah-700', label: 'Verified' },
  historical: { icon: History, cls: 'bg-earth-50 border-earth-300 text-earth-700', label: 'Historical' },
  developing: { icon: FlaskConical, cls: 'bg-gold-50 border-gold-300 text-gold-700', label: 'Developing' },
  'source-supported': { icon: BadgeCheck, cls: 'bg-savannah-50 border-savannah-200 text-savannah-700', label: 'Source-supported' },
};

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function BulletinsPage() {
  const { data, isLoading, error, refetch } = useBulletins();

  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="Intelligence Bulletins"
        lede="Published bulletins from the Intelligence Centre. Every bulletin is labelled verified, historical or developing — so you always know whether you are reading settled information, documented history, or a question still being researched."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading ? (
          <LoadingState label="Loading bulletins…" />
        ) : error ? (
          <ErrorState message="Bulletins could not be loaded. Please try again." retry={() => refetch()} />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No bulletins published yet"
            description="Bulletins will appear here as the Intelligence Centre publishes them."
          />
        ) : (
          <div className="max-w-3xl space-y-6">
            {data.map((b) => {
              const meta = STATUS_META[b.status] ?? STATUS_META.verified;
              const Icon = meta.icon;
              const date = formatDate(b.published_at);
              return (
                <article
                  key={b.id}
                  className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${meta.cls}`}>
                      <Icon className="h-3.5 w-3.5" />
                      {meta.label}
                    </span>
                    {date && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-500">
                        <Clock className="h-3.5 w-3.5" />
                        {date}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl text-savannah-900">{b.title}</h2>
                  <p className="mt-3 text-sm text-charcoal-700 leading-relaxed whitespace-pre-line">
                    {b.body}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
