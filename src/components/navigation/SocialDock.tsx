import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const SOCIALS = [
  { name: 'Facebook', href: '', color: '#1877F2', icon: Facebook },
  { name: 'Instagram', href: '', color: 'linear-gradient(45deg,#FEDA75,#D62976 55%,#4F5BD5)', icon: Instagram },
  { name: 'LinkedIn', href: '', color: '#0A66C2', icon: Linkedin },
  { name: 'X', href: '', color: '#111111', mark: '𝕏' },
  { name: 'YouTube', href: '', color: '#FF0033', icon: Youtube },
];

export function SocialDock() {
  return (
    <aside aria-label="AFRICA SPECTACLE social media" className="fixed right-2 top-1/2 z-[60] -translate-y-1/2 sm:right-3">
      <div className="flex flex-col items-center gap-2 rounded-full border border-[#d7ad46]/45 bg-[#09100c]/95 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,.42)] backdrop-blur-xl sm:gap-2.5 sm:p-2">
        <span className="mb-1 hidden px-1 text-[8px] font-bold uppercase tracking-[.2em] text-[#e9c66f] [writing-mode:vertical-rl] sm:block">Follow</span>
        {SOCIALS.map(({ name, href, color, icon: Icon, mark }) => (
          <a key={name} href={href || undefined} aria-label={href ? `AFRICA SPECTACLE on ${name}` : `${name} profile coming soon`} title={href ? name : `${name} · profile coming soon`} aria-disabled={!href} onClick={event => { if (!href) event.preventDefault(); }} target={href ? '_blank' : undefined} rel={href ? 'noopener noreferrer' : undefined}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition duration-200 sm:h-10 sm:w-10 ${href ? 'hover:-translate-y-0.5 hover:brightness-110' : 'cursor-default opacity-90'}`}
            style={{ background: color }}>
            {Icon ? <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2.2} aria-hidden="true"/> : <span className="text-lg font-bold" aria-hidden="true">{mark}</span>}
          </a>
        ))}
      </div>
    </aside>
  );
}
