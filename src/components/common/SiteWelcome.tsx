import { useEffect, useState } from 'react';
import { supabase } from '../../services/supabase/client';
import { FireworksReveal } from './FireworksReveal';

const WELCOME_TITLE = 'AFRICA SPECTACLE — Official Inaugural Welcome Film';

export function SiteWelcome({ onComplete }: { onComplete: () => void }) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setResolved(true);
      return () => { alive = false; };
    }

    void (async () => {
      try {
        const { data, error } = await supabase
          .from('media_items')
          .select('url')
          .eq('title', WELCOME_TITLE)
          .eq('media_type', 'video')
          .eq('is_published', true)
          .maybeSingle();
        if (!alive) return;
        if (!error && data?.url) setVideoUrl(data.url);
      } catch {
        // Fall back to the built-in cinematic fireworks reveal.
      } finally {
        if (alive) setResolved(true);
      }
    })();

    return () => { alive = false; };
  }, []);

  if (!resolved) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0d0b]" role="status" aria-label="Preparing your welcome">
        <div className="text-center text-gold-200">
          <p className="font-serif text-2xl tracking-[0.2em]">AFRICA SPECTACLE</p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-sand-100/65">Welcome to the experience</p>
          <button onClick={onComplete} className="mt-10 rounded-full border border-white/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.25em] text-white/75 hover:border-gold-300 hover:text-gold-200">
            Enter website
          </button>
        </div>
      </div>
    );
  }

  if (videoUrl && !failed) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black" role="dialog" aria-label="AFRICA SPECTACLE welcome film">
        <video
          className="h-full w-full object-contain sm:object-cover"
          src={videoUrl}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={onComplete}
          onError={() => setFailed(true)}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/65 to-transparent" />
        <div className="absolute bottom-6 right-5 flex items-center gap-3">
          <span className="hidden text-[10px] uppercase tracking-[0.25em] text-white/65 sm:inline">Welcome to Africa Spectacle</span>
          <button
            type="button"
            onClick={onComplete}
            className="rounded-full border border-white/35 bg-black/40 px-5 py-2.5 text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur-md transition hover:border-gold-300 hover:text-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-300"
          >
            Enter website
          </button>
        </div>
      </div>
    );
  }

  return <FireworksReveal onComplete={onComplete} />;
}
