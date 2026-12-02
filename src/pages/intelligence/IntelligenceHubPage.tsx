import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowRight, Bird, BookOpen, Bug, GitBranch, Megaphone, Mountain } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { useSpecies, useHabitatsThreats, useEvidence, useBulletins } from '../../hooks/useIntelligence';

const SECTIONS = [
  { to: '/intelligence/species', label: 'Species Intelligence', icon: Bird, desc: 'The migratory wildlife of the ecosystem, with sourced profiles.' },
  { to: '/intelligence/cycle', label: 'The Migration Cycle', icon: GitBranch, desc: 'Five phases, and why the timetable is never guaranteed.' },
  { to: '/intelligence/habitats-threats', label: 'Habitats & Threats', icon: Mountain, desc: 'The habitat nodes that sustain the journey and the threats that endanger it.' },
  { to: '/intelligence/evidence', label: 'Evidence Library', icon: BookOpen, desc: 'Research and monitoring records with status and attribution.' },
  { to: '/intelligence/bulletins', label: 'Intelligence Bulletins', icon: Megaphone, desc: 'Published bulletins, labelled verified, historical or developing.' },
];

function StatCard({ label, value, to }: { label: string; value: number | '—'; to: string }) {
  return (
    <Link
      to={to}
      className="group rounded-xl border border-savannah-200 bg-white p-5 shadow-sm hover:border-gold-400 transition-colors"
    >
      <p className="font-serif text-3xl text-savannah-800">
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-charcoal-600">{label}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-savannah-700 group-hover:text-gold-700 transition-colors">
        View
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

export function IntelligenceHubPage() {
  const species = useSpecies();
  const habitats = useHabitatsThreats();
  const evidence = useEvidence();
  const bulletins = useBulletins();

  const loading = species.isLoading || habitats.isLoading || evidence.isLoading || bulletins.isLoading;
  const error = species.error || habitats.error || evidence.error || bulletins.error;

  const habitatCount = habitats.data?.filter((h) => h.kind === 'habitat').length ?? 0;
  const threatCount = habitats.data?.filter((h) => h.kind === 'threat').length ?? 0;

  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="Migration Intelligence Centre"
        lede="Sourced, honestly labelled intelligence about the Great Migration — species, cycle, habitats, threats, evidence and bulletins. Every item carries its status and source. Nothing on these pages is live tracking, and nothing is invented."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-xl bg-savannah-100" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-earth-300 bg-earth-50 p-6 text-sm text-charcoal-700">
            Intelligence content could not be loaded right now. Please try again shortly —
            this does not affect any other part of the platform.
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Species profiles" value={species.data?.length ?? '—'} to="/intelligence/species" />
              <StatCard label="Habitat nodes" value={habitatCount} to="/intelligence/habitats-threats" />
              <StatCard label="Documented threats" value={threatCount} to="/intelligence/habitats-threats" />
              <StatCard label="Evidence records" value={evidence.data?.length ?? '—'} to="/intelligence/evidence" />
            </div>

            <div className="mt-6 rounded-xl border border-gold-300/60 bg-gold-50 p-4 flex gap-3">
              <Bug className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" aria-hidden />
              <p className="text-sm text-charcoal-700 leading-relaxed">
                <strong className="text-savannah-900">How to read intelligence here.</strong>{' '}
                Items are labelled <em>verified</em> (sourced, settled), <em>historical</em>{' '}
                (documented past events) or <em>developing</em> (active research with open
                questions). Where a figure is uncertain or contested, we say so in the item
                itself rather than presenting a false precision.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SECTIONS.map(({ to, label, icon: Icon, desc }) => (
                <Link
                  key={to}
                  to={to}
                  className="group rounded-2xl border border-savannah-200 bg-white p-6 shadow-sm hover:border-gold-400 hover:shadow-md transition-all"
                >
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-savannah-50 border border-savannah-200 text-savannah-700">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h2 className="font-serif text-xl text-savannah-900">{label}</h2>
                  <p className="mt-2 text-sm text-charcoal-600 leading-relaxed">{desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-savannah-700 group-hover:text-gold-700 transition-colors">
                    Open section
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>

            {bulletins.data && bulletins.data.length > 0 && (
              <div className="mt-14">
                <h2 className="font-serif text-2xl sm:text-3xl text-savannah-900 mb-6">
                  Latest bulletins
                </h2>
                <div className="space-y-4">
                  {bulletins.data.slice(0, 2).map((b) => (
                    <Link
                      key={b.id}
                      to="/intelligence/bulletins"
                      className="block rounded-xl border border-savannah-200 bg-white p-6 shadow-sm hover:border-gold-400 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="rounded-full bg-savannah-50 border border-savannah-200 px-2.5 py-0.5 text-xs font-semibold text-savannah-700">
                          {b.status}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg text-savannah-900">{b.title}</h3>
                      <p className="mt-1.5 text-sm text-charcoal-600 leading-relaxed line-clamp-2">
                        {b.body}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export { SECTIONS as INTELLIGENCE_SECTIONS };
