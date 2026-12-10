import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  image?: string;
  imageAlt?: string;
}

const DEFAULT_HEADER_IMAGE = 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&w=2400&q=85';

export function PageHeader({
  eyebrow,
  title,
  lede,
  image = DEFAULT_HEADER_IMAGE,
  imageAlt = 'The Great Migration moving across the African savannah',
}: PageHeaderProps) {
  return (
    <header className="relative isolate flex min-h-[320px] items-center overflow-hidden border-b border-gold-300/20 bg-[#101810] text-sand-50 sm:min-h-[360px] lg:min-h-[400px]">
      <img
        src={image}
        alt={imageAlt}
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,10,6,.91)_0%,rgba(5,10,6,.68)_54%,rgba(5,10,6,.34)_100%),linear-gradient(0deg,rgba(5,10,6,.48),transparent_70%)]" />
      <div className="mx-auto w-full max-w-[1312px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[.2em] text-gold-300 sm:text-xs">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance font-serif text-4xl leading-[1.08] text-sand-50 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lede && (
          <div className="mt-5 max-w-[46rem] text-base leading-7 text-sand-100/90 sm:text-lg sm:leading-8">
            {lede}
          </div>
        )}
      </div>
    </header>
  );
}
