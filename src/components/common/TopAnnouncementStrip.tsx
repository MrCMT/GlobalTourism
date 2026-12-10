import { Link } from 'react-router-dom';
import { LanguageSelector } from '../navigation/LanguageSelector';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/25 bg-[#080b08] text-[#f8edca]">
      <div className="mx-auto flex min-h-11 max-w-[1600px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-10">
        <Link
          to="/calendar"
          className="text-[10px] font-bold uppercase tracking-[.12em] text-[#f8edca] transition hover:text-white sm:text-xs sm:tracking-[.16em]"
          aria-label="23–25 July 2027 · THE KENYA EXPERIENCE"
        >
          23–25 July 2027 · THE KENYA EXPERIENCE
        </Link>
        <LanguageSelector compact />
      </div>
    </div>
  );
}
