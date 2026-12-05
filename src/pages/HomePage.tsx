import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, HeartHandshake, Leaf, PawPrint, Sparkles, Users } from 'lucide-react';
import { EventHero } from '../components/common/EventHero';

const PILLARS = [
  { icon: PawPrint, title: 'Nature & the Living Planet', text: 'Wildlife, migration, biodiversity and extraordinary natural places.' },
  { icon: Users, title: 'People & Culture', text: 'Living heritage, music, art, food, creativity and African stories.' },
  { icon: Globe2, title: 'Tourism & Discovery', text: 'Destinations, hospitality, adventure and meaningful visitor journeys.' },
  { icon: HeartHandshake, title: 'Enterprise & Opportunity', text: 'Innovation, agriculture, investment, trade and African enterprise.' },
  { icon: Sparkles, title: 'Global Celebration', text: 'Signature experiences that connect communities and audiences worldwide.' },
];

export function HomePage() {
  return (
    <div className="bg-[#f7f2e8]">
      <EventHero />
      <section className="relative z-10 border-y border-[#c7a45d]/35 bg-[#0b100c] text-[#f8f0dc]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-5 gap-y-8 px-5 py-9 sm:px-10 lg:grid-cols-5 lg:gap-7 lg:px-16 lg:py-11">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-gold-300/50 text-gold-300"><Icon className="h-4 w-4" strokeWidth={1.5}/></span>
              <div><h2 className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-gold-200 sm:text-[10px]">{title}</h2><p className="mt-2 text-[11px] leading-relaxed text-sand-100/65">{text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#f7f2e8] px-5 py-20 sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-16 top-8 w-72 opacity-[.07]"><img src="/africa-spectacle-logo.svg" alt="" aria-hidden="true" /></div>
        <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="spectacle-eyebrow">A permanent global brand · Founded in Kenya</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#182016] sm:text-6xl">The world comes<br/><span className="spectacle-gold-text">to witness Africa.</span></h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-[#4c4b3f]">AFRICA SPECTACLE brings the world's attention to extraordinary natural, cultural and human experiences. It connects people, places, wildlife, creativity and enterprise through unforgettable experiences and international storytelling.</p>
            <p className="mt-5 text-sm leading-relaxed text-[#6c6859]">Kenya is the permanent founding home. The inaugural 2027 story is the Great Migration, a shared Serengeti–Mara ecosystem across Kenya and Tanzania. The brand's identity remains constant while its stories and participants reflect Africa's diversity.</p>
            <Link to="/experience" className="mt-8 inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">Discover the experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>
      <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <p className="spectacle-eyebrow text-gold-300">The inaugural chapter · 2027</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Kenya opens the stage.<br/><span className="spectacle-gold-text">Africa tells its story.</span></h2>
            <Link to="/participate" className="inline-flex shrink-0 items-center gap-3 border border-gold-200/70 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#11150e] hover:brightness-110">Join the Experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-sand-100/55">The Great Kenya Experience is an independent initiative under development. Dates, venues, programme elements and partners remain subject to confirmation and formal approvals. Registration is not permission to enter a protected area. Protected-area access remains subject to the relevant authorities and applicable permits.</p>
        </div>
      </section>
    </div>
  );
}
