import { Link } from 'react-router-dom';
import { CloudRain, Sun, TreeDeciduous, Waves, ArrowRight } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { MIGRATION_PHASES } from '../../data/ecosystem';

const PHASE_ICONS = [CloudRain, Sun, TreeDeciduous, Waves, TreeDeciduous];

export function CyclePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Migration Intelligence"
        title="The Migration Cycle"
        lede="The annual journey, in five broad phases. It is driven by rainfall and the green growth that follows it — which is why the timing shifts year to year, and why no honest platform can promise the herds will be in one place on a given date."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="rounded-xl border border-gold-300/60 bg-gold-50 p-4 flex gap-3 mb-12">
          <CloudRain className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
          <p className="text-sm text-charcoal-700 leading-relaxed">
            <strong className="text-savannah-900">A cycle, not a schedule.</strong> The months
            below describe typical patterns from historical observation. Rain arrives at
            different times in different years, and the herds follow the grass, not the
            calendar. In a dry year the whole rhythm can shift by weeks.
          </p>
        </div>

        <ol className="relative border-l-2 border-savannah-200 ml-3 space-y-12">
          {MIGRATION_PHASES.map((phase, i) => {
            const Icon = PHASE_ICONS[i] ?? Sun;
            return (
              <li key={phase.id} className="ml-6">
                <span className="absolute -left-[9px] mt-1.5 flex h-4 w-4 rounded-full border-2 border-gold-400 bg-sand-50" />
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Icon className="h-5 w-5 text-savannah-700" strokeWidth={1.75} />
                  <h2 className="font-serif text-2xl text-savannah-900">{phase.name}</h2>
                </div>
                <p className="text-sm font-semibold text-gold-700 mb-2">{phase.months}</p>
                <p className="text-sm text-charcoal-600 leading-relaxed max-w-2xl">
                  {phase.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 rounded-2xl bg-savannah-900 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl text-sand-50">See the cycle on the map</h2>
            <p className="mt-2 text-sm text-sand-100/80 max-w-xl">
              The Migration Explorer shows each phase as an indicative seasonal zone across the
              ecosystem — clearly labelled as historical pattern, not live position.
            </p>
          </div>
          <Link
            to="/migration"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300 transition-colors shrink-0"
          >
            Open the Migration Explorer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
