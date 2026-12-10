import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/25 bg-[#080b08] text-[#f8edca]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,190,83,.12),transparent_72%)]" />
      <div className="relative mx-auto grid min-h-11 max-w-[1600px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-6 lg:px-10">
        <Link to="/experience" className="inline-flex min-w-0 items-center gap-2" aria-label="The Kenya Experience 2027">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f0c75e] shadow-[0_0_8px_2px_rgba(242,195,75,.45)]" aria-hidden="true" />
          <span className="text-[9px] font-extrabold uppercase tracking-[.13em] text-[#f3d27d] sm:text-[10px] sm:tracking-[.16em]">Kenya 2027</span>
        </Link>
        <div className="flex min-w-0 items-center justify-center gap-2 text-center sm:gap-4">
          <Link to="/calendar" className="text-[9px] font-bold uppercase tracking-[.1em] text-[#f8edca] transition hover:text-white sm:text-[10px] sm:tracking-[.16em]">
            <span className="sm:hidden">23–25 July 2027</span>
            <span className="hidden sm:inline">23–25 July 2027 · THE KENYA EXPERIENCE</span>
          </Link>
          <span className="hidden h-3 w-px bg-[#e4c36c]/45 sm:block" aria-hidden="true" />
          <Link to="/founding-story" className="hidden items-center gap-1 text-[10px] font-semibold text-[#f2d47e] transition hover:text-white md:inline-flex">
            The founding story <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex justify-end">
          <LanguageSelector compact />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f7e7ad]/60 to-transparent" />
    </div>
  );
}
