import { Link } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { LanguageSelector } from '../navigation/LanguageSelector';

const WHATSAPP_URL = 'https://wa.me/254728538676';
const CONTACT_EMAIL = 'hello@africaspectacle.com';

export function TopAnnouncementStrip() {
  return (
    <div className="relative z-[55] border-b border-[#f7e7ad]/20 bg-[#080b08] text-[#f8edca]">
      <div className="mx-auto flex min-h-9 max-w-[1600px] items-center justify-between gap-3 px-3 py-1.5 sm:px-5 2xl:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-medium text-[#f2b6a6] transition hover:text-white sm:text-[11px]" aria-label="Email AFRICA SPECTACLE">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#EA4335]" aria-hidden="true" />
            <span className="truncate">{CONTACT_EMAIL}</span>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-[#8ee0a6] transition hover:text-white sm:text-[11px]" aria-label="Chat with AFRICA SPECTACLE on WhatsApp">
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp chat</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
        <Link to="/editions/kenya-2027/calendar" className="hidden text-center text-[9px] font-medium uppercase tracking-[.13em] text-[#f8edca] transition hover:text-white sm:block sm:text-[10px]" aria-label="Open the full Kenya Experience programme for 23 to 25 July 2027">
          23–25 July 2027 · THE KENYA EXPERIENCE
        </Link>
        <div className="shrink-0"><LanguageSelector compact /></div>
      </div>
      <Link to="/editions/kenya-2027/calendar" className="block border-t border-white/[.06] py-1 text-center text-[9px] font-medium uppercase tracking-[.13em] text-[#f8edca] transition hover:text-white sm:hidden" aria-label="Open the full Kenya Experience programme for 23 to 25 July 2027">
        23–25 July 2027 · THE KENYA EXPERIENCE
      </Link>
    </div>
  );
}
