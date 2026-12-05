import { Link } from 'react-router-dom';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

export function EventHero() {
  const videoUrl = import.meta.env.VITE_MIGRATION_HERO_VIDEO_URL as string | undefined;
  const [muted, setMuted] = useState(true);
  return (
    <section className="relative isolate min-h-[min(820px,calc(100svh-76px))] overflow-hidden bg-[#10150f] text-white" aria-label="The Great Migration">
      <div className="absolute inset-0 -z-20 bg-[#17170f]" />
      <img src="/mara-migration-scene.svg" alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      {videoUrl && <video className="absolute inset-0 -z-[5] h-full w-full object-cover" autoPlay muted={muted} loop playsInline preload="metadata" poster="/mara-migration-scene.svg" aria-label="Great Wildebeest Migration film"><source src={videoUrl} type="video/mp4" /></video>}
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(6,10,7,.88)_0%,rgba(8,12,8,.54)_48%,rgba(8,12,8,.12)_100%),linear-gradient(0deg,rgba(7,10,7,.84)_0%,transparent_55%)]" />
      <div className="relative mx-auto flex min-h-[min(820px,calc(100svh-76px))] max-w-[1500px] items-center px-5 py-24 sm:px-10 lg:px-16">
        <div className="max-w-4xl pt-5">
          <div className="mb-8 inline-flex items-center gap-3 border-l-2 border-gold-300 pl-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-200 sm:text-xs">Africa Spectacle</span>
            <span className="h-1 w-1 rounded-full bg-gold-300" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/75 sm:text-xs">Inaugural 2027</span>
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-gold-200 sm:text-sm">Kenya welcomes the world</p>
          <h1 className="max-w-4xl font-serif text-6xl font-medium uppercase leading-[.96] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[108px]">
            The Great<br/><span className="text-gold-300">Migration</span>
          </h1>
          <p className="mt-7 max-w-2xl font-serif text-lg leading-relaxed text-white/90 sm:text-2xl">
            Witness one of the greatest wildlife spectacles on Earth.
          </p>
          <p className="mt-3 max-w-xl text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-100/90 sm:text-xs">
            Africa Spectacle · The Great Kenya Experience
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/experience" className="inline-flex items-center gap-3 bg-gold-300 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#11150e] transition hover:bg-gold-200">
              Explore the Experience <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/participate" className="inline-flex items-center border border-white/60 bg-black/15 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-gold-200 hover:text-gold-100">
              Register Your Interest
            </Link>
          </div>
          <p className="mt-7 max-w-lg text-[11px] leading-relaxed text-white/65">
            The Great Migration is a shared Serengeti–Mara ecosystem. Wildlife movements and river crossings are natural events and cannot be guaranteed to a fixed date.
          </p>
        </div>
      </div>
      {videoUrl && <button type="button" onClick={() => setMuted(v => !v)} className="absolute bottom-6 right-6 inline-flex items-center gap-2 border border-white/25 bg-black/35 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md" aria-label={muted ? 'Unmute migration film' : 'Mute migration film'}>{muted ? <VolumeX className="h-4 w-4"/> : <Volume2 className="h-4 w-4"/>}{muted ? 'Sound off' : 'Sound on'}</button>}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/80 to-transparent" />
    </section>
  );
}
