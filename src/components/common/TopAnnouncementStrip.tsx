import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] overflow-hidden border-b border-[#f5dfa1]/35 bg-[linear-gradient(100deg,#8f651d_0%,#d9b44f_38%,#f0d88d_55%,#bd9137_100%)] text-[#11170f]">
      <div className="mx-auto flex min-h-9 max-w-[1500px] items-center justify-center gap-2 px-3 py-2 text-center sm:min-h-10 sm:gap-3 sm:px-8">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden="true"/>
        <p className="text-[8px] font-extrabold uppercase leading-relaxed tracking-[.13em] sm:text-[10px] sm:tracking-[.2em]">
          One great migration. Two nations. A world united by wonder.
        </p>
        <span className="hidden h-3 w-px bg-[#30230d]/35 sm:block" aria-hidden="true"/>
        <Link to="/migration" className="inline-flex shrink-0 items-center gap-1 text-[8px] font-extrabold uppercase tracking-[.12em] underline decoration-[#30230d]/45 underline-offset-2 transition hover:gap-2 sm:text-[9px] sm:tracking-[.17em]">
          Discover the journey <ArrowUpRight className="h-3 w-3"/>
        </Link>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/45"/>
    </div>
  );
}
