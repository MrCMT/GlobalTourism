import { Link } from 'react-router-dom';
import { Hammer, ArrowRight } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  eyebrow: string;
  description: string;
}

export function PlaceholderPage({ title, eyebrow, description }: PlaceholderPageProps) {
  return (
    <div>
      <section className="bg-savannah-900">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-3">{eyebrow}</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-sand-50 text-balance max-w-3xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl rounded-2xl border border-savannah-200 bg-white p-8 shadow-sm">
          <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 border border-gold-300 text-gold-700">
            <Hammer className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <p className="text-charcoal-600 leading-relaxed mb-4">{description}</p>
          <p className="text-sm text-charcoal-500 leading-relaxed mb-6">
            This section is part of the platform's phased build and will be connected to real
            content and data as it is developed — never with invented material.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-savannah-700 hover:text-gold-700 transition-colors"
          >
            Return to the homepage
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
