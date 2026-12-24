import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Share2 } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const DEFAULT_SOCIAL_URLS: Record<string, string> = {
  facebook: 'https://www.facebook.com/africaspectacle/',
  instagram: 'https://www.instagram.com/africaspectacle/',
  tiktok: 'https://www.tiktok.com/@africaspectacle',
  linkedin: 'https://www.linkedin.com/company/africaspectacle/',
  x: 'https://x.com/africaspectacle',
  youtube: 'https://www.youtube.com/@africaspectacle',
  threads: 'https://www.threads.com/@africaspectacle',
};

const SOCIALS = [
  { name: 'Facebook', key: 'facebook', color: '#1877F2', icon: Facebook },
  { name: 'Instagram', key: 'instagram', color: 'linear-gradient(45deg,#FEDA75,#D62976 55%,#4F5BD5)', icon: Instagram },
  { name: 'TikTok', key: 'tiktok', color: '#111111', mark: '♪' },
  { name: 'LinkedIn', key: 'linkedin', color: '#0A66C2', icon: Linkedin },
  { name: 'X', key: 'x', color: '#111111', mark: '𝕏' },
  { name: 'YouTube', key: 'youtube', color: '#FF0033', icon: Youtube },
  { name: 'Threads', key: 'threads', color: '#171717', mark: '@' },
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
    <aside aria-label="AFRICA SPECTACLE social media" className="fixed right-1 top-1/2 z-[60] -translate-y-1/2 sm:right-1.5">
      <div className="flex flex-col items-center gap-0.5 rounded-full border border-[#d7ad46]/30 bg-[#09100c]/75 p-0.5 shadow-[0_5px_16px_rgba(0,0,0,.24)] backdrop-blur-md sm:gap-0.5 sm:p-0.5">
        <span className="mb-0.5 px-0.5 text-[7px] font-medium uppercase tracking-[.12em] text-[#e9c66f] [writing-mode:vertical-rl]">Follow</span>
        {SOCIALS.map(({ name, key, color, icon: Icon, mark }) => {
          const href = socialUrls[key] || DEFAULT_SOCIAL_URLS[key];
          return (
            <a key={name} href={href} aria-label={`Follow AFRICA SPECTACLE on ${name}`} title={`Follow on ${name}`} target="_blank" rel="noopener noreferrer"
              className="group/social relative flex h-5 w-5 items-center justify-center rounded-full text-white/95 shadow-sm transition duration-200 hover:brightness-110 sm:h-[22px] sm:w-[22px]"
              style={{ background: color }}>
              {Icon ? <Icon className="h-3 w-3" strokeWidth={1.7} aria-hidden="true"/> : <span className="text-xs font-medium" aria-hidden="true">{mark}</span>}
              <span className="pointer-events-none absolute right-full mr-2 translate-x-1 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-[11px] font-medium text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/social:translate-x-0 group-hover/social:opacity-100">Follow {name}</span>
            </a>
          );
        })}
        <span className="my-0.5 h-px w-3 bg-[#d7ad46]/40" />
        <button type="button" onClick={sharePage} aria-label="Share AFRICA SPECTACLE" title="Share this page"
          className="group/share relative flex h-6 w-6 items-center justify-center rounded-full bg-[#c99d42] text-[#11170f] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f0d58c] sm:h-9 sm:w-9">
          <Share2 className="h-3 w-3" aria-hidden="true"/>
          <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-xs font-semibold text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/share:opacity-100">Share this page</span>
        </button>
        {shareStatus && <span role="status" aria-live="polite" className="absolute right-full mr-2 whitespace-nowrap rounded-md bg-[#0b100c] px-3 py-2 text-xs text-[#f7e7ad]">{shareStatus}</span>}
      </div>
    </aside>
  );
}
