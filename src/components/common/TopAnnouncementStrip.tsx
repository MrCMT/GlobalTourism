import { Link } from 'react-router-dom';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/25 bg-[#080b08] text-[#f8edca]">
      <div className="relative mx-auto grid min-h-11 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 sm:px-6 lg:px-10">
        <span aria-hidden="true" />
        <Link
          to="/calendar"
          className="text-center text-[9px] font-bold uppercase tracking-[.08em] text-[#f8edca] transition hover:text-white sm:text-xs sm:tracking-[.16em]"
          aria-label="23–25 July 2027 · THE KENYA EXPERIENCE"
        >
          23–25 July 2027 · THE KENYA EXPERIENCE
        </Link>
        <div className="justify-self-end"><LanguageSelector compact /></div>
      </div>
    </div>
  );
}
