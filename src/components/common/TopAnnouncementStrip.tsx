import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] overflow-hidden border-b border-[#f7e7ad]/35 bg-[#080b08] text-[#f8edca]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,190,83,.22),transparent_68%)]" />
      <div className="relative mx-auto flex min-h-10 max-w-[1500px] items-center justify-center gap-2 px-3 py-2 text-center sm:min-h-11 sm:gap-4 sm:px-8">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#f2d47e] sm:block" aria-hidden="true" />
        <p className="spectacle-gold-text text-[8px] font-extrabold uppercase leading-relaxed tracking-[.16em] sm:text-[10px] sm:tracking-[.25em]">
          The World Comes to Witness Africa
        </p>
        <span className="hidden h-3 w-px bg-[#e4c36c]/45 sm:block" aria-hidden="true" />
        <Link to="/migration" className="inline-flex shrink-0 items-center gap-1 text-[8px] font-bold uppercase tracking-[.12em] text-[#f7e7ad] underline decoration-[#d7ad46]/60 underline-offset-2 transition hover:gap-2 sm:text-[9px] sm:tracking-[.17em]">
          Discover the 2027 inaugural story <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f7e7ad]/80 to-transparent" />
    </div>
  );
}
