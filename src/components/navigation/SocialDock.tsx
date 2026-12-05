import { Copy, Facebook, Linkedin, Mail, MessageCircle, Twitter } from 'lucide-react';

const CAMPAIGN_URL = 'https://www.africaspectacle.com/';
const SHARE_TEXT = 'Discover Africa Spectacle — The Great Kenya Experience, Inaugural 2027. Experience Kenya. Experience Africa.';

const CHANNELS = [
  { name: 'Facebook', icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(CAMPAIGN_URL)}` },
  { name: 'X', icon: Twitter, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(CAMPAIGN_URL)}&text=${encodeURIComponent(SHARE_TEXT)}` },
  { name: 'LinkedIn', icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(CAMPAIGN_URL)}` },
  { name: 'WhatsApp', icon: MessageCircle, href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${CAMPAIGN_URL}`)}` },
  { name: 'Email', icon: Mail, href: `mailto:?subject=${encodeURIComponent('Africa Spectacle — The Great Kenya Experience')}&body=${encodeURIComponent(`${SHARE_TEXT}\n\n${CAMPAIGN_URL}`)}` },
];

export function SocialDock() {
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(CAMPAIGN_URL);
      const status = document.getElementById('social-dock-status');
      if (status) status.textContent = 'Campaign link copied';
    } catch {
      const status = document.getElementById('social-dock-status');
      if (status) status.textContent = 'Copy unavailable in this browser';
    }
  };

  return (
    <aside aria-label="Share Africa Spectacle" className="fixed right-2 top-1/2 z-[60] -translate-y-1/2 sm:right-3">
      <div className="flex flex-col items-center gap-1.5 rounded-full border border-[#d7ad46]/40 bg-[#09100c]/90 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,.38)] backdrop-blur-xl sm:gap-2 sm:p-2">
        <span className="mb-1 hidden px-1 text-[8px] font-bold uppercase tracking-[.2em] text-[#e9c66f] [writing-mode:vertical-rl] sm:block">Share</span>
        {CHANNELS.map(({ name, icon: Icon, href }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share Africa Spectacle on ${name}`} title={`Share on ${name}`} className="flex h-8 w-8 items-center justify-center rounded-full text-[#f5edda] transition duration-200 hover:bg-[#d7ad46] hover:text-[#10150e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9c66f] sm:h-10 sm:w-10">
            <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.8}/>
          </a>
        ))}
        <button type="button" onClick={copyLink} aria-label="Copy Africa Spectacle website link" title="Copy campaign link" className="flex h-8 w-8 items-center justify-center rounded-full text-[#e9c66f] transition hover:bg-[#d7ad46] hover:text-[#10150e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9c66f] sm:h-10 sm:w-10">
          <Copy className="h-4 w-4 sm:h-[18px] sm:w-[18px]"/>
        </button>
      </div>
      <span id="social-dock-status" role="status" aria-live="polite" className="sr-only"/>
    </aside>
  );
}
