import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { openGatewayPanel } from './GatewayPanels';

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
    <section className="relative isolate min-h-[min(760px,calc(100svh-136px))] overflow-hidden bg-[#0f2f2a] text-white" aria-label="AFRICA SPECTACLE — The Kenya Experience countdown">
      <div className="absolute inset-0 -z-20 bg-[#0f2f2a]" />
      <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2400&q=85" alt="" aria-hidden="true" decoding="async" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-35" />
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(7,24,20,.97)_0%,rgba(9,35,29,.88)_47%,rgba(8,31,26,.48)_100%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.13] lg:block"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto grid min-h-[min(760px,calc(100svh-136px))] max-w-[1600px] items-center gap-8 px-5 py-14 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-16 lg:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e7c777] sm:text-xs">A permanent African institution · Inaugural edition · Kenya</p>
          <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[92px]">Africa is<br/><span className="spectacle-gold-text">the story.</span></h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">One country in the spotlight. A continent in the story.</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">Each edition brings the world to witness one African country in full: its people, wonders, achievements and opportunities.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/editions/kenya-2027" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#11150e] shadow-[0_0_30px_rgba(215,173,70,.18)] transition hover:brightness-110">Explore the Kenya Experience <ArrowRight className="h-4 w-4" /></Link>
            <button type="button" onClick={() => openGatewayPanel('travel')} className="inline-flex items-center gap-3 border border-white/65 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-white/10">Plan your visit</button>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center py-5 lg:py-0">
          <div className="absolute aspect-square w-[min(82vw,440px)] rounded-full bg-[#c8962b]/20 blur-3xl" />
          <div className="relative flex aspect-square w-[min(82vw,440px)] flex-col items-center justify-center rounded-full border border-[#f5dfa0]/80 bg-[radial-gradient(circle_at_50%_42%,#fff0bd_0%,#e3b94f_28%,#c8962b_52%,#7c5319_76%,#3b2a14_100%)] px-5 text-center text-[#172019] shadow-[0_0_0_12px_rgba(200,150,43,.10),0_0_80px_rgba(200,150,43,.34),inset_0_0_45px_rgba(255,247,210,.38)]">
            <p className="text-[9px] font-extrabold uppercase tracking-[.25em] text-[#4d3715] sm:text-[10px]">The Kenya Experience</p>
            <p className="mt-2 font-serif text-5xl font-semibold tabular-nums sm:text-6xl lg:text-7xl">{countdown.days.toLocaleString('en-US')}</p>
            <p className="mt-1 text-[9px] font-extrabold uppercase tracking-[.2em] text-[#4d3715] sm:text-[10px]">Days to go</p>
            <div className="mt-5 grid w-[78%] grid-cols-3 gap-2 border-t border-[#75501c]/35 pt-4">
              {units.slice(1).map(unit => <div key={unit.label}><span className="block font-serif text-xl tabular-nums sm:text-2xl">{String(unit.value).padStart(2, '0')}</span><span className="block text-[8px] font-bold uppercase tracking-[.1em] text-[#4d3715]">{unit.label}</span></div>)}
            </div>
            <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#3f2c12]">23–25 July 2027 · Kenya</p>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e5c46d]/90 to-transparent" />
    </section>
  );
}
