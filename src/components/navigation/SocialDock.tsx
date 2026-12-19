import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Share2, MessageCircle } from 'lucide-react';
import { useOrganisationProfile } from '../../hooks/useOrganisationProfile';

const DEFAULT_SOCIAL_URLS: Record<string, string> = {
  facebook: 'https://www.facebook.com/africaspectacle/',
  instagram: 'https://www.instagram.com/africaspectacle/',
  tiktok: 'https://www.tiktok.com/@africaspectacle',
  linkedin: 'https://www.linkedin.com/company/africaspectacle/',
  x: 'https://x.com/africaspectacle',
  youtube: 'https://www.youtube.com/@africaspectacle',
  threads: 'https://www.threads.com/@africaspectacle',
  whatsapp: 'https://wa.me/254728538676',
};

const SOCIALS = [
  { name: 'Facebook', key: 'facebook', color: '#1877F2', icon: Facebook },
  { name: 'Instagram', key: 'instagram', color: 'linear-gradient(45deg,#FEDA75,#D62976 55%,#4F5BD5)', icon: Instagram },
  { name: 'TikTok', key: 'tiktok', color: '#111111', mark: '♪' },
  { name: 'LinkedIn', key: 'linkedin', color: '#0A66C2', icon: Linkedin },
  { name: 'X', key: 'x', color: '#111111', mark: '𝕏' },
  { name: 'YouTube', key: 'youtube', color: '#FF0033', icon: Youtube },
  { name: 'Threads', key: 'threads', color: '#171717', mark: '@' },
  { name: 'WhatsApp', key: 'whatsapp', color: '#25D366', icon: MessageCircle },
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
      <div className="flex flex-col items-center gap-0.5 rounded-full border border-[#d7ad46]/40 bg-[#09100c]/95 p-0.5 shadow-[0_8px_24px_rgba(0,0,0,.36)] backdrop-blur-xl sm:gap-1 sm:p-1">
        <span className="mb-0.5 px-0.5 text-[7px] font-extrabold uppercase tracking-[.12em] text-[#e9c66f] [writing-mode:vertical-rl]">Follow</span>
        {SOCIALS.map(({ name, key, color, icon: Icon, mark }) => {
          const href = socialUrls[key] || DEFAULT_SOCIAL_URLS[key];
          return (
            <a key={name} href={href} aria-label={`Follow AFRICA SPECTACLE on ${name}`} title={`Follow on ${name}`} target="_blank" rel="noopener noreferrer"
              className="group/social relative flex h-6 w-6 items-center justify-center rounded-full text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:h-7 sm:w-7"
              style={{ background: color }}>
              {Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true"/> : <span className="text-sm font-bold" aria-hidden="true">{mark}</span>}
              <span className="pointer-events-none absolute right-full mr-2 translate-x-1 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-xs font-semibold text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/social:translate-x-0 group-hover/social:opacity-100">Follow {name}</span>
            </a>
          );
        })}
        <span className="my-0.5 h-px w-3 bg-[#d7ad46]/40" />
        <button type="button" onClick={sharePage} aria-label="Share AFRICA SPECTACLE" title="Share this page"
          className="group/share relative flex h-8 w-8 items-center justify-center rounded-full bg-[#c99d42] text-[#11170f] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f0d58c] sm:h-9 sm:w-9">
          <Share2 className="h-3.5 w-3.5" aria-hidden="true"/>
          <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-[#d7ad46]/30 bg-[#0b100c] px-3 py-2 text-xs font-semibold text-[#f7e7ad] opacity-0 shadow-lg transition group-hover/share:opacity-100">Share this page</span>
        </button>
        {shareStatus && <span role="status" aria-live="polite" className="absolute right-full mr-2 whitespace-nowrap rounded-md bg-[#0b100c] px-3 py-2 text-xs text-[#f7e7ad]">{shareStatus}</span>}
      </div>
    </aside>
  );
}
