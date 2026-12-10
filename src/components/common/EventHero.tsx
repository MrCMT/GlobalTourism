import { Link } from 'react-router-dom';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

export function EventHero() {
  const videoUrl = import.meta.env.VITE_MIGRATION_HERO_VIDEO_URL as string | undefined;
  const [muted, setMuted] = useState(true);
  return (
    <section className="relative isolate min-h-[min(800px,calc(100svh-136px))] overflow-hidden bg-[#090d0a] text-white" aria-label="Africa Spectacle — The Great Migration">
      <div className="absolute inset-0 -z-20 bg-[#10150f]" />
      <img src="https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000" alt="" aria-hidden="true" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      {videoUrl && <video className="absolute inset-0 -z-[5] h-full w-full object-cover" autoPlay muted={muted} loop playsInline preload="metadata" poster="/mara-migration-scene.svg" aria-label="Great Wildebeest Migration film"><source src={videoUrl} type="video/mp4" /></video>}
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(5,8,6,.91)_0%,rgba(8,12,8,.62)_48%,rgba(8,12,8,.16)_100%),linear-gradient(0deg,rgba(7,10,7,.88)_0%,transparent_58%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.13] lg:block"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto flex min-h-[min(800px,calc(100svh-136px))] max-w-[1600px] items-center px-5 py-16 sm:px-10 lg:px-16">
        <div className="max-w-5xl">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.38em] text-gold-200 sm:text-xs">The World Comes to Witness Africa</p>
          <h1 className="max-w-5xl font-serif text-5xl font-medium uppercase leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[110px]">
            Africa<br/><span className="spectacle-gold-text">Spectacle.</span>
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">One continent. Infinite wonders. A world invited to witness.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/experience" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#11150e] shadow-[0_0_30px_rgba(215,173,70,.18)] transition hover:brightness-110">Explore Africa Spectacle <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/participate" className="inline-flex items-center border border-white/60 bg-black/20 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-gold-200 hover:text-gold-100"></Link>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">AFRICA SPECTACLE is a global celebration of Africa’s extraordinary nature, people, cultures, destinations, creativity and possibilities. A continent-wide stage for unforgettable experiences, shared discovery and a world united in witnessing Africa.</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">Kenya launches the inaugural 2027 edition, with the Great Migration as one of its signature natural spectacles. Wildlife movements and river crossings cannot be guaranteed to a fixed date.</p>
        </div>
      </div>
      {videoUrl && <button type="button" onClick={() => setMuted(v => !v)} className="absolute bottom-6 right-6 inline-flex items-center gap-2 border border-white/25 bg-black/35 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md" aria-label={muted ? 'Unmute migration film' : 'Mute migration film'}>{muted ? <VolumeX className="h-4 w-4"/> : <Volume2 className="h-4 w-4"/>}{muted ? 'Sound off' : 'Sound on'}</button>}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/90 to-transparent" />
    </section>
  );
}
