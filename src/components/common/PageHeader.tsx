import { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
}

export function PageHeader({ eyebrow, title, lede }: PageHeaderProps) {
  return (
    <section className="bg-savannah-900">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-3">{eyebrow}</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-sand-50 text-balance max-w-3xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-5 max-w-2xl text-sand-100/85 leading-relaxed">{lede}</p>
        )}
      </div>
    </section>
  );
}
