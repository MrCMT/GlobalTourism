import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] overflow-hidden border-b border-[#f7e7ad]/35 bg-[#080b08] text-[#f8edca]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_38%_0%,rgba(232,190,83,.24),transparent_72%)]" />
      <div className="relative mx-auto flex min-h-12 max-w-[1600px] items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Sparkles className="hidden h-4 w-4 shrink-0 text-[#f2d47e] sm:block" aria-hidden="true" />
          <Link to="/migration" className="group flex min-w-0 items-center gap-2 text-left">
            <span className="hidden text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e8c777] md:inline">Kenya 2027</span>
            <span className="hidden h-3 w-px bg-[#e4c36c]/45 md:block" aria-hidden="true" />
            <span className="hidden text-[9px] font-semibold leading-snug text-[#f8edca] md:inline sm:text-[10px]">
              Across the Serengeti–Mara, one of Earth’s great wildlife journeys connects ecosystems, communities and nations. In July 2027, Kenya invites the world to witness, celebrate and help protect this living wonder.
            </span>
            <span className="text-[9px] font-semibold leading-snug text-[#f8edca] md:hidden">Kenya 2027 · Witness the Great Migration and discover the people, places and purpose behind Africa’s living wonder.</span>
            <ArrowUpRight className="hidden h-3.5 w-3.5 shrink-0 text-[#f7e7ad] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" />
          </Link>
        </div>
        <div className="shrink-0 border-l border-[#e4c36c]/30 pl-3 sm:pl-5">
          <LanguageSelector compact />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f7e7ad]/80 to-transparent" />
    </div>
  );
}
