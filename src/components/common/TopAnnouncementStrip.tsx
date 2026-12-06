import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/35 bg-[#080b08] text-[#f8edca]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,190,83,.2),transparent_72%)]" />
      <div className="relative mx-auto grid min-h-12 max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 sm:px-6 lg:px-10">
        <span className="hidden sm:block" aria-hidden="true" />
        <div className="flex min-w-0 flex-col items-center justify-center text-center sm:flex-row sm:gap-4">
          <span className="whitespace-normal text-[9px] sm:whitespace-nowrap font-extrabold uppercase tracking-[.13em] text-[#f8edca] sm:text-[10px] sm:tracking-[.2em]">ONE CONTINENT. A THOUSAND WORLDS. INFINITE WONDERS</span>
          <span className="hidden h-3 w-px bg-[#e4c36c]/55 sm:block" aria-hidden="true" />
          <Link to="/founding-story" className="inline-flex items-center gap-1 text-[9px] font-bold text-[#f2d47e] transition hover:text-white sm:text-[10px]">
            Discover the story behind AFRICA SPECTACLE
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex justify-end">
          <LanguageSelector compact />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f7e7ad]/80 to-transparent" />
    </div>
  );
}
