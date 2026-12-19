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

const HERO_SCENES = [
  {
    label: 'Antelope and cheetah · The Maasai Mara',
    image: 'https://images.pexels.com/photos/29339541/pexels-photo-29339541.jpeg?auto=compress&cs=tinysrgb&w=2400',
    position: 'center 48%',
  },
  {
    label: 'The Big Five · Lion, leopard, elephant, rhino and buffalo',
    image: 'https://i0.wp.com/meektrailssafaris.com/wp-content/uploads/2025/10/the-Big-5-animals-in-kenya-pictures.jpg',
    position: 'center 50%',
  },
  {
    label: 'The Living Planet',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2400&q=85',
    position: 'center 52%',
  },
  {
    label: 'Kenya’s green highlands',
    image: 'https://images.myguide-cdn.com/kenya/companies/tea-farm-tour-from-nairobi-kiambethu/large/tea-farm-tour-from-nairobi-kiambethu-3780262.jpg',
    position: 'center 48%',
  },
  {
    label: 'Tea country · Kericho and the highlands',
    image: 'https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=2400&q=85',
    position: 'center 50%',
  },
  {
    label: 'Coffee country · Mount Kenya and the central highlands',
    image: 'https://cafenairobi.com/cdn/shop/articles/c12_a79eb9e5-9fee-4aba-8d1b-4dd1ed1fc6af_1024x1024.webp?v=1738526765',
    position: 'center 50%',
  },
  {
    label: 'Livestock, pastoral heritage and open rangelands',
    image: 'https://kevevapi.or.ke/assets/cattle-DVd4dMNt.webp',
    position: 'center 48%',
  },
  {
    label: 'The capital · Nairobi',
    image: 'https://www.bullutmaitha.co.ke/_next/image?q=100&url=%2F_next%2Fstatic%2Fmedia%2Fnairobi.4b4dcc3b.jpg&w=3840',
    position: 'center 50%',
  },
  {
    label: 'Kenya’s people and living cultures',
    image: 'https://www.wafugajifestival.co.ke/img/gallery-1.jpg',
    position: 'center 50%',
  },
];

export function EventHero() {
  const [countdown, setCountdown] = useState<Countdown>(getCountdown);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sceneTimer = window.setInterval(() => {
      setActiveScene(current => (current + 1) % HERO_SCENES.length);
    }, 7500);
    return () => window.clearInterval(sceneTimer);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];
  const scene = HERO_SCENES[activeScene];

  return (
    <section className="as-home-hero relative isolate min-h-[min(760px,calc(100svh-136px))] overflow-hidden bg-[#090d0a] text-white" aria-label="AFRICA SPECTACLE — The Kenya Experience countdown">
      <div className="absolute inset-0 -z-20 bg-[#090d0a]" />
      {HERO_SCENES.map((item, index) => (
        <img
          key={item.label}
          src={item.image}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'auto'}
          loading={index === 0 ? 'eager' : 'lazy'}
          style={{ objectPosition: item.position }}
          className={`as-home-hero-scene absolute inset-0 -z-10 h-full w-full object-cover ${activeScene === index ? 'is-active' : ''}`}
        />
      ))}
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(5,7,6,.94)_0%,rgba(5,7,6,.78)_44%,rgba(5,7,6,.43)_100%)]" />
      <div className="absolute inset-0 -z-[3] bg-[linear-gradient(0deg,rgba(5,7,6,.58)_0%,transparent_32%,rgba(5,7,6,.16)_100%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.13] lg:block"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto grid min-h-[min(760px,calc(100svh-136px))] max-w-[1600px] items-center gap-8 px-5 py-14 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-16 lg:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e7c777] sm:text-xs">A permanent African institution · Inaugural edition · Kenya</p>
          <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[92px]">Africa is<br/><span className="spectacle-gold-text">the story.</span></h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">One country in the spotlight. A continent in the story.</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">Each edition brings the world to witness one African country in full: its people, wonders, achievements and opportunities.</p>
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
      <div className="absolute bottom-5 left-5 z-10 flex items-center gap-3 sm:left-10 lg:left-16" aria-live="polite">
        <span className="h-px w-8 bg-[#e5c46d]" />
        <span className="text-[10px] font-bold uppercase tracking-[.18em] text-white/85">{scene.label}</span>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e5c46d]/90 to-transparent" />
    </section>
  );
}
