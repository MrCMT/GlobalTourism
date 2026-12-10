import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Share2 } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const SOCIALS = [
  { name: 'Facebook', key: 'facebook', href: socialUrls.facebook ?? '', color: '#1877F2', icon: Facebook },
  { name: 'Instagram', key: 'instagram', href: socialUrls.instagram ?? '', color: 'linear-gradient(45deg,#FEDA75,#D62976 55%,#4F5BD5)', icon: Instagram },
  { name: 'TikTok', key: 'tiktok', href: socialUrls.tiktok ?? '', color: '#111111', mark: '♪' },
  { name: 'LinkedIn', key: 'linkedin', href: socialUrls.linkedin ?? '', color: '#0A66C2', icon: Linkedin },
  { name: 'X', key: 'x', href: socialUrls.x ?? '', color: '#111111', mark: '𝕏' },
  { name: 'YouTube', key: 'youtube', href: socialUrls.youtube ?? '', color: '#FF0033', icon: Youtube },
];

export function SocialDock() {
  const [shareStatus, setShareStatus] = useState('');
  const { data: organisation } = useOrganisationProfile();
  const socialUrls = organisation?.social_links ?? {};
  const sharePage = async () => {
    const shareData = { title: 'AFRICA SPECTACLE — The World Comes to Witness Africa', text: 'One continent. A thousand worlds. Infinite wonders. Discover AFRICA SPECTACLE.', url: window.location.href };
    try {
      if (navigator.share) { await navigator.share(shareData); setShareStatus('Shared'); }
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareData.url); setShareStatus('Link copied'); }
      else {
        const field = document.createElement('textarea'); field.value = shareData.url; field.setAttribute('readonly', '');
        field.style.position = 'absolute'; field.style.left = '-9999px'; document.body.appendChild(field); field.select();
        const copied = document.execCommand('copy'); field.remove(); setShareStatus(copied ? 'Link copied' : 'Copy unavailable');
      }
    } catch (error) { if (error instanceof Error && error.name === 'AbortError') return; setShareStatus('Share unavailable'); }
    window.setTimeout(() => setShareStatus(''), 2400);
  };

  return (
    <aside aria-label="AFRICA SPECTACLE social media" className="fixed right-1.5 top-1/2 z-[60] -translate-y-1/2 sm:right-2">
      <div className="flex flex-col items-center gap-1 rounded-full border border-[#d7ad46]/45 bg-[#09100c]/95 p-1 shadow-[0_12px_40px_rgba(0,0,0,.42)] backdrop-blur-xl sm:gap-1.5 sm:p-1.5">
        <span className="mb-0.5 px-1 text-[8px] font-extrabold uppercase tracking-[.16em] text-[#e9c66f] [writing-mode:vertical-rl]">Follow</span>
        {SOCIALS.map(({ name, href, color, icon: Icon, mark }) => (
          <a key={name} href={href || undefined} aria-label={href ? `Follow AFRICA SPECTACLE on ${name}` : `${name} profile coming soon`} title={href ? `Follow on ${name}` : `${name} · profile coming soon`} aria-disabled={!href} onClick={event => { if (!href) event.preventDefault(); }} target={href ? '_blank' : undefined} rel={href ? 'noopener noreferrer' : undefined}
            className={`group/social relative flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition duration-200 sm:h-9 sm:w-9 ${href ? 'hover:-translate-y-0.5 hover:brightness-110' : 'cursor-default opacity-90'}`}
            style={{ background: color }}>
            {Icon ? <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true"/> : <span className="text-base font-bold" aria-hidden="true">{mark}</span>}
            <span className="pointer-events-none absolute right-full mr-2 translate-x-1 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-xs font-semibold text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/social:translate-x-0 group-hover/social:opacity-100">{href ? `Follow ${name}` : `${name} · coming soon`}</span>
          </a>
        ))}
        <span className="my-0.5 h-px w-4 bg-[#d7ad46]/40" />
        <button type="button" onClick={sharePage} aria-label="Share AFRICA SPECTACLE" title="Share this page"
          className="group/share relative flex h-8 w-8 items-center justify-center rounded-full bg-[#c99d42] text-[#11170f] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f0d58c] sm:h-9 sm:w-9">
          <Share2 className="h-4 w-4" aria-hidden="true"/>
          <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-xs font-semibold text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/share:opacity-100">Share this page</span>
        </button>
        {shareStatus && <span role="status" aria-live="polite" className="absolute right-full mr-2 whitespace-nowrap rounded-md bg-[#0b100c] px-3 py-2 text-xs text-[#f7e7ad]">{shareStatus}</span>}
      </div>
    </aside>
  );
}
