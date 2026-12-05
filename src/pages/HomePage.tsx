import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, HeartHandshake, Leaf, PawPrint } from 'lucide-react';
import { EventHero } from '../components/common/EventHero';

const HIGHLIGHTS = [
  { icon: PawPrint, title: 'A Global Celebration', text: 'A living natural wonder brings the world together.' },
  { icon: Globe2, title: "Kenya's Heritage", text: 'Discover the people, culture and extraordinary places of Kenya.' },
  { icon: HeartHandshake, title: 'County Participation', text: 'A national invitation for communities, counties and institutions.' },
  { icon: Leaf, title: 'A World-Class Experience', text: 'Tourism, enterprise, conservation and opportunity in one story.' },
];

export function HomePage() {
  return (
    <div className="bg-[#f7f2e8]">
      <EventHero />
      <section className="relative z-10 border-b border-[#c7a45d]/35 bg-[#10170f] text-[#f8f0dc]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-5 gap-y-8 px-5 py-10 sm:px-10 lg:grid-cols-4 lg:gap-8 lg:px-16 lg:py-12">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-gold-300/50 text-gold-300"><Icon className="h-5 w-5" strokeWidth={1.5}/></span>
              <div><h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-200 sm:text-xs">{title}</h2><p className="mt-2 max-w-[230px] text-xs leading-relaxed text-sand-100/65">{text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9a7026]">Africa Spectacle · Inaugural 2027</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#182016] sm:text-5xl">Experience Kenya.<br/><span className="text-[#a77c2e]">Experience Africa.</span></h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-[#4c4b3f]">The Great Migration is the heartbeat of this inaugural experience. Around it, Kenya opens a window to its extraordinary landscapes, wildlife, culture, creativity, food, communities and enterprise.</p>
            <p className="mt-5 text-sm leading-relaxed text-[#6c6859]">The migration is a shared Serengeti–Mara ecosystem across Kenya and Tanzania. Its movements are governed by nature; river crossings and wildlife encounters cannot be promised for a particular date.</p>
            <Link to="/experience" className="mt-8 inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-bold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">Discover the experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>
      <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-300">The invitation</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Come for the spectacle.<br/>Discover the country. Meet its people.</h2>
            <Link to="/participate" className="inline-flex shrink-0 items-center gap-3 bg-gold-300 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#11150e] hover:bg-gold-200">Join the Experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-sand-100/55">The Great Kenya Experience is an independent initiative under development. Dates, venues, programme elements and partners remain subject to confirmation and formal approvals. Registration is not permission to enter a protected area.</p>
        </div>
      </section>
    </div>
  );
}
