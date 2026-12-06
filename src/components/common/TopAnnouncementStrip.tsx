import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/35 bg-[#080b08] text-[#f8edca]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,190,83,.2),transparent_72%)]" />
      <div className="relative mx-auto grid min-h-12 max-w-[1600px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 py-2 sm:gap-4 sm:px-6 lg:px-10">
        <Link to="/calendar" className="group inline-flex min-w-0 items-center gap-1.5 sm:gap-2" aria-label="Kenya 2027 inaugural event">
          <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
            <span className="absolute h-2.5 w-2.5 kenya-inaugural-flare rounded-full bg-[#f0c75e]/65" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#ffe7a0] shadow-[0_0_9px_3px_rgba(242,195,75,.75)]" />
          </span>
          <span className="hidden text-[9px] font-extrabold uppercase leading-tight tracking-[.13em] text-[#f3d27d] sm:inline sm:text-[10px] sm:tracking-[.16em]">Kenya 2027<br/><span className="text-[8px] tracking-[.12em] text-[#fff0c7]/75">Inaugural</span></span>
          <span className="text-[8px] font-extrabold uppercase tracking-[.08em] text-[#f3d27d] sm:hidden">Kenya<br/>2027</span>
          <MapPin className="hidden h-3.5 w-3.5 shrink-0 text-[#e8c66f] sm:block" aria-hidden="true" />
        </Link>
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
