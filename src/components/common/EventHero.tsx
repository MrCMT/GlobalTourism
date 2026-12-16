import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Countdown = { days: number; hours: number; minutes: number; seconds: number };
const EVENT_START = new Date('2027-07-23T00:00:00+03:00').getTime();

function getCountdown(): Countdown {
  const remaining = Math.max(0, EVENT_START - Date.now());
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000),
  };
}

export function EventHero() {
  const [countdown, setCountdown] = useState<Countdown>(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section className="relative isolate min-h-[min(760px,calc(100svh-136px))] overflow-hidden bg-[#090d0a] text-white" aria-label="AFRICA SPECTACLE — The Kenya Experience countdown">
      <div className="absolute inset-0 -z-20 bg-[#10150f]" />
      <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2400&q=85" alt="Africa's extraordinary natural landscapes" aria-hidden="true" decoding="async" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(5,8,6,.93)_0%,rgba(8,12,8,.66)_48%,rgba(8,12,8,.24)_100%),linear-gradient(0deg,rgba(7,10,7,.9)_0%,transparent_62%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.15] lg:block"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto flex min-h-[min(760px,calc(100svh-136px))] max-w-[1600px] items-center px-5 py-16 sm:px-10 lg:px-16">
        <div className="max-w-5xl">
          <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.3em] text-gold-200 sm:text-xs">The inaugural national edition · Kenya · 23–25 July 2027</p>
          <h1 className="max-w-5xl font-serif text-5xl font-medium uppercase leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[104px]">Africa is<br/><span className="spectacle-gold-text">the story.</span></h1>
          <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">One country in the spotlight. A continent in the story. The world is invited.</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">The Great Migration is the central attraction of the Kenya Experience. The wider story brings together Kenya's people, cultures, landscapes, creativity, institutions and enterprise.</p>
          <div className="mt-8 max-w-[620px] border-y border-[#e5c46d]/45 py-5">
            <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#f0d58f]">The world comes to witness Kenya</p>
            <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-live="off" aria-label="Countdown to 23 July 2027">
              {units.map(unit => <div key={unit.label} className="border border-white/15 bg-black/25 px-2 py-3 text-center backdrop-blur-sm"><span className="block font-serif text-3xl text-[#f6df9b] tabular-nums sm:text-4xl">{String(unit.value).padStart(2, '0')}</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.12em] text-white/65">{unit.label}</span></div>)}
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[.12em] text-white/65">23–25 July 2027 · Kenya</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/editions/kenya-2027" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#11150e] shadow-[0_0_30px_rgba(215,173,70,.18)] transition hover:brightness-110">Explore the Kenya Experience <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/countries/kenya/travel" className="inline-flex items-center gap-3 border border-white/65 px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-white/10">Plan your visit</Link>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/90 to-transparent" />
    </section>
  );
}
