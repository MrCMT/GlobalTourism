import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';

export function EventHero() {
  const videoUrl = import.meta.env.VITE_MIGRATION_HERO_VIDEO_URL as string | undefined;
  const posterUrl = import.meta.env.VITE_MIGRATION_HERO_POSTER_URL as string | undefined;
  const [videoFailed, setVideoFailed] = useState(false);
  const [muted, setMuted] = useState(true);
  const showVideo = Boolean(videoUrl) && !videoFailed;

  return (
    <section className="relative isolate min-h-[min(850px,calc(100svh-4rem))] overflow-hidden bg-[#10160f] text-white" aria-label="The Great Kenya Experience">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_80%,#776039_0%,#26331e_38%,#10160f_78%)]" />
      {showVideo && (
        <video
          key={videoUrl}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          poster={posterUrl}
          onError={() => setVideoFailed(true)}
          aria-label="Cinematic film of the Great Wildebeest Migration"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      {!showVideo && (
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true" style={posterUrl ? { backgroundImage: `url("${posterUrl}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,9,0.08)_0%,rgba(8,13,9,0.12)_38%,#0b120d_100%)]" />
          <svg className="absolute bottom-0 h-[54%] w-full opacity-75" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="savannah-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c9a45d" stopOpacity=".08" />
                <stop offset="1" stopColor="#111a10" stopOpacity=".9" />
              </linearGradient>
            </defs>
            <path fill="url(#savannah-sky)" d="M0 180 Q260 80 520 190 T1060 170 T1600 150 V620 H0Z" />
            <path fill="#172318" d="M0 320 Q250 245 480 315 T960 290 T1600 300 V620 H0Z" />
            <path fill="#0c140e" d="M0 430 Q350 360 700 420 T1300 395 T1600 420 V620 H0Z" />
            {Array.from({ length: 30 }, (_, i) => {
              const x = 55 + i * 52;
              const y = 390 + Math.sin(i * 1.7) * 35;
              const scale = 0.48 + (i % 5) * 0.13;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${scale})`} fill="#080e09" opacity=".9">
                  <path d="M0 0 C-10 -18 -8 -37 0 -49 C8 -37 10 -18 0 0Z" />
                  <path d="M-3 -5 L-7 -44 M3 -5 L7 -44 M0 -4 L0 -58" stroke="#080e09" strokeWidth="3" />
                  <ellipse cx="0" cy="0" rx="24" ry="9" />
                </g>
              );
            })}
            {Array.from({ length: 20 }, (_, i) => {
              const x = 35 + i * 82;
              const y = 500 + Math.sin(i * 2.1) * 22;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(.65)`} fill="#080d08">
                  <ellipse cx="0" cy="0" rx="23" ry="10" />
                  <path d="M12 -4 L25 -13 L31 -12 L25 -2 L16 1 M-12 5 L-15 23 M0 6 L-1 23 M12 4 L15 22 M-19 -3 L-29 -13 L-34 -12" stroke="#080d08" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M25 -13 L29 -20 L32 -18 L31 -12" stroke="#080d08" strokeWidth="2" fill="none" />
                </g>
              );
            })}
          </svg>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,8,.74),rgba(7,12,8,.25)_62%,rgba(7,12,8,.35)),linear-gradient(0deg,rgba(7,12,8,.86),transparent_70%)]" />
        </div>
      )}
      <div className="absolute inset-0 -z-[5] bg-gradient-to-r from-[#081009]/75 via-[#081009]/25 to-transparent" />
      <div className="relative mx-auto flex min-h-[min(850px,calc(100svh-4rem))] max-w-content items-end px-4 pb-20 pt-24 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3">
            <img src="/africa-spectacle-mark.svg" alt="" className="h-11 w-11" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-gold-200 sm:text-xs">
              Africa Spectacle <span className="mx-2 text-white/35">/</span> Inaugural 2027
            </p>
          </div>
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-gold-200 sm:text-sm">
            Kenya · The world is invited
          </p>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-8xl">
            The Great Kenya Experience
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-white/85 sm:text-2xl">
            Come for the spectacle. Discover a country of extraordinary possibilities.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-100 sm:text-xs">
            <span>Friday</span><span className="text-white/35">/</span><span>Saturday</span><span className="text-white/35">/</span><span>Sunday</span>
            <span className="ml-1 text-[10px] font-normal tracking-[0.12em] text-white/60">2027 dates to be announced</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/attend" className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-savannah-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-gold-300">
              Join the Experience <ArrowDown className="h-4 w-4" />
            </Link>
            <Link to="/migration" className="inline-flex items-center rounded-full border border-white/45 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-gold-200 hover:bg-white/10">
              Explore the Great Migration
            </Link>
            <Link to="/partners" className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/60 hover:text-white">
              Become a Partner
            </Link>
          </div>
          <p className="mt-6 max-w-xl text-xs leading-relaxed text-white/55">
            The migration is a shared Serengeti–Mara ecosystem. Wildlife movements and river crossings are natural events and cannot be guaranteed to a fixed date.
          </p>
        </div>
      </div>
      {showVideo && (
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-xs text-white backdrop-blur-md transition hover:bg-black/55"
          aria-label={muted ? 'Unmute migration film' : 'Mute migration film'}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {muted ? 'Sound off' : 'Sound on'}
        </button>
      )}
      {videoFailed && (
        <span className="sr-only" role="status">The migration film could not be loaded. Showing the illustrated fallback.</span>
      )}
    </section>
  );
}
