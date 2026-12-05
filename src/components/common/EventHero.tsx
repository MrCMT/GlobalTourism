import { Link } from 'react-router-dom';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

const MIGRATION_STILL = 'https://images.pexels.com/photos/33734692/pexels-photo-33734692.jpeg?auto=compress&cs=tinysrgb&w=2400';

export function EventHero() {
  const videoUrl = import.meta.env.VITE_MIGRATION_HERO_VIDEO_URL as string | undefined;
  const [muted, setMuted] = useState(true);
  return (
    <section className="relative isolate min-h-[min(840px,calc(100svh-82px))] overflow-hidden bg-[#090d0a] text-white" aria-label="Africa Spectacle — The Great Migration">
      <div className="absolute inset-0 -z-20 bg-[#10150f]" />
      <img src={MIGRATION_STILL} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      {videoUrl && <video className="absolute inset-0 -z-[5] h-full w-full object-cover" autoPlay muted={muted} loop playsInline preload="metadata" poster={MIGRATION_STILL} aria-label="Great Wildebeest Migration film"><source src={videoUrl} type="video/mp4" /></video>}
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(5,8,6,.91)_0%,rgba(8,12,8,.62)_48%,rgba(8,12,8,.16)_100%),linear-gradient(0deg,rgba(7,10,7,.88)_0%,transparent_58%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.13] lg:block"><img src="/africa-spectacle-logo.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto flex min-h-[min(840px,calc(100svh-82px))] max-w-[1600px] items-center px-5 py-24 sm:px-10 lg:px-16">
        <div className="max-w-5xl pt-5">
          <div className="mb-8 inline-flex items-center gap-3 border-l-2 border-gold-300 pl-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-gold-200 sm:text-xs">Africa Spectacle</span>
            <span className="h-1 w-1 rounded-full bg-gold-300" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/75 sm:text-xs">Founded in Kenya · Inaugural 2027</span>
          </div>
          <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.38em] text-gold-200 sm:text-xs">The World Comes to Witness Africa</p>
          <h1 className="max-w-5xl font-serif text-5xl font-medium uppercase leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[104px]">
            Africa<br/><span className="spectacle-gold-text">Spectacle.</span>
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">
            One continent. Infinite wonders. A world invited to witness.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-[9px] font-bold uppercase tracking-[.22em] text-gold-100/90 sm:text-[10px]">
            <span className="border border-gold-200/35 bg-black/20 px-3 py-2">Permanent home · Kenya</span>
            <span className="border border-gold-200/35 bg-black/20 px-3 py-2">Inaugural story · The Great Migration</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/experience" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#11150e] shadow-[0_0_30px_rgba(215,173,70,.18)] transition hover:brightness-110">
              Explore Africa Spectacle <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/participate" className="inline-flex items-center border border-white/60 bg-black/20 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-gold-200 hover:text-gold-100">
              Join the Experience
            </Link>
          </div>
          <p className="mt-7 max-w-xl text-[11px] leading-relaxed text-white/65">
            In 2027, Kenya introduces the world to the Great Migration within the shared Serengeti–Mara ecosystem. Wildlife movements and river crossings cannot be guaranteed to a fixed date.
          </p>
          <p className="mt-3 text-[10px] text-white/45">Illustrative editorial photograph · See image credits</p>
        </div>
      </div>
      {videoUrl && <button type="button" onClick={() => setMuted(v => !v)} className="absolute bottom-6 right-6 inline-flex items-center gap-2 border border-white/25 bg-black/35 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md" aria-label={muted ? 'Unmute migration film' : 'Mute migration film'}>{muted ? <VolumeX className="h-4 w-4"/> : <Volume2 className="h-4 w-4"/>}{muted ? 'Sound off' : 'Sound on'}</button>}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/90 to-transparent" />
    </section>
  );
}
