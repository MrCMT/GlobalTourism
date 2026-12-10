import { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
}

export function PageHeader({ eyebrow, title, lede }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-gold-300/20 bg-[#101810] text-sand-50">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_10%,rgba(196,154,69,.13),transparent_48%),linear-gradient(115deg,rgba(5,10,6,.55),transparent_70%)]" />
      <div className="mx-auto max-w-[1312px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[.2em] text-gold-300 sm:text-xs">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance font-serif text-4xl leading-[1.08] text-sand-50 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lede && (
          <div className="mt-5 max-w-[46rem] text-base leading-7 text-sand-100/85 sm:text-lg sm:leading-8">
            {lede}
          </div>
        )}
      </div>
    </header>
  );
}
