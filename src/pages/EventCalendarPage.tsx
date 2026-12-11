import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Globe2, Utensils, Sparkles, ShieldCheck } from 'lucide-react';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const JULY_DAYS = Array.from({ length: 35 }, (_, index) => index < 3 ? null : index - 2).filter(day => day === null || day <= 31);

const EVENT_DAYS = [
  {
    date: 'Friday · 23 July 2027',
    label: 'THE INAUGURAL',
    title: 'THE WORLD IS INVITED',
    description: 'A formal opening introducing AFRICA SPECTACLE and its founding vision to leaders, international guests, institutional partners and media.',
    points: ['Official welcome and inaugural address', 'International and institutional exchange', 'The beginning of the AFRICA SPECTACLE story'],
  },
  {
    date: 'Saturday · 24 July 2027',
    label: 'THE GRAND SPECTACLE',
    title: 'THE WORLD COMES ALIVE',
    description: 'The defining public experience: Kenya’s natural wonders, cultures, food, creativity, enterprise and innovation brought together on one shared stage.',
    points: ['Kenya’s natural and cultural worlds', 'Food, creativity, enterprise and innovation', 'A shared public experience'],
  },
  {
    date: 'Sunday · 25 July 2027',
    label: 'THE LEGACY',
    title: 'THE STORY CONTINUES',
    description: 'A considered continuation focused on relationships, selected engagements and the enduring work of connecting Africa with the world.',
    points: ['Relationships and selected engagements', 'Cultural and destination experiences', 'The next chapter of AFRICA SPECTACLE'],
  },
];

export function EventCalendarPage() {
  return (
    <div className="min-h-screen bg-[#f6f0e4]">
      <section className="relative isolate overflow-hidden bg-[#0b120c] text-white">
        <img src="https://images.unsplash.com/photo-1756475471671-48813cf5ea5b?auto=format&fit=crop&w=2200&q=85" alt="African savannah at first light" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080d09]/95 via-[#080d09]/70 to-[#080d09]/35" />
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
          <p className="text-xs font-extrabold uppercase tracking-[.25em] text-[#e5c579]">THE KENYA EXPERIENCE · JULY 2027</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-tight sm:text-7xl">Three days.<br /><span className="spectacle-gold-text">A defining African experience.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85">The inaugural AFRICA SPECTACLE experience brings Kenya’s natural wonders, people, cultures and possibilities into focus across three distinct days.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/book" className="inline-flex min-h-12 items-center gap-2 bg-[#e5c579] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#172116]">Register your interest <ArrowUpRight className="h-4 w-4" /></Link>
            <Link to="/founding-story" className="inline-flex min-h-12 items-center gap-2 border border-white/50 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white">Discover the founding story</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
        <div className="rounded-2xl border border-[#d6c49b] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#98702c]">Event dates</p><h2 className="mt-1 font-serif text-3xl text-[#182016]">July 2027</h2></div>
            <CalendarDays className="h-8 w-8 text-[#a47a2e]" />
          </div>
          <div className="mt-7 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map(day => <div key={day} className="py-2 text-xs font-bold uppercase tracking-wider text-[#777366]">{day}</div>)}
            {JULY_DAYS.map((day, index) => <div key={index} className={`relative flex min-h-11 items-center justify-center rounded-lg text-sm ${day === 23 ? 'border border-[#c7a45d] font-semibold text-[#172116]' : day === 24 ? 'bg-[#172116] font-extrabold text-[#f5dfaa]' : day === 25 ? 'bg-[#e9dfca] font-semibold text-[#45483e]' : 'text-[#45483e]'}`}>{day}</div>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="inline-flex items-center gap-2 text-[#5e604f]"><span className="h-3 w-3 rounded-sm border border-[#c7a45d]" /> Friday · THE INAUGURAL</span>
            <span className="inline-flex items-center gap-2 text-[#5e604f]"><span className="h-3 w-3 rounded-sm bg-[#172116]" /> Saturday · THE GRAND SPECTACLE</span>
            <span className="inline-flex items-center gap-2 text-[#5e604f]"><span className="h-3 w-3 rounded-sm bg-[#e9dfca]" /> Sunday · THE LEGACY</span>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#98702c]">The intended three-day framework</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-[#182016] sm:text-4xl">A journey from inaugural vision to lasting legacy.</h2>
          <p className="mt-5 text-base leading-relaxed text-[#5c5b50]">The day themes below communicate the intended shape of the occasion, not a confirmed programme. Activities, venues, speakers, timings and access arrangements will be published after formal approval.</p>
          <div className="mt-7 flex flex-wrap gap-5">
            <Link to="/experience" className="inline-flex items-center gap-2 border-b border-[#a77c2e] pb-2 text-sm font-bold uppercase tracking-[.12em] text-[#76571f]">Explore the experience <ArrowUpRight className="h-4 w-4" /></Link>
            <Link to="/book" className="inline-flex items-center gap-2 border-b border-[#a77c2e] pb-2 text-sm font-bold uppercase tracking-[.12em] text-[#76571f]">Attend Saturday <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#101810] px-5 py-16 text-[#f8f0dc] sm:px-10 lg:py-20">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#e5c579]">Proposed day themes · 23–25 July 2027</p>
          <h2 className="mt-3 font-serif text-4xl">Three days. One intended journey.</h2>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {EVENT_DAYS.map((day, index) => <article key={day.date} className={`border p-6 sm:p-7 ${index === 1 ? 'border-[#d7ad46] bg-[#d7ad46]/10' : 'border-white/15 bg-white/[.035]'}`}>
              <p className="text-sm font-bold uppercase tracking-[.16em] text-[#e5c579]">{day.date}</p>
              <p className="mt-4 text-sm font-extrabold uppercase tracking-[.16em] text-white/65">{day.label}</p>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl">{day.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-white/80">{day.description}</p>
              <ul className="mt-6 space-y-3">{day.points.map(point => <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d7ad46]" />{point}</li>)}</ul>
              {index === 1 && <Link to="/experience#kenya-moment" className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-[#e5c579] pb-2 text-sm font-extrabold uppercase tracking-[.12em] text-[#f0d58f] transition hover:text-white">Discover THE KENYA MOMENT <ArrowUpRight className="h-4 w-4" /></Link>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="border border-[#ded3bb] bg-white p-6"><Globe2 className="h-6 w-6 text-[#98702c]" /><h3 className="mt-4 font-serif text-xl">A shared national stage</h3><p className="mt-2 text-base leading-relaxed text-[#626054]">The experience is intended to provide a shared platform for Kenya’s regions, communities and contributors. Participation and presentation details remain subject to confirmation.</p></article>
          <article className="border border-[#ded3bb] bg-white p-6"><Utensils className="h-6 w-6 text-[#98702c]" /><h3 className="mt-4 font-serif text-xl">Kenya, Beyond What You Know</h3><p className="mt-2 text-base leading-relaxed text-[#626054]">A window into the places, people, food, culture, agriculture, creativity and enterprise that make Kenya a country of many worlds.</p></article>
          <article className="border border-[#ded3bb] bg-white p-6"><Sparkles className="h-6 w-6 text-[#98702c]" /><h3 className="mt-4 font-serif text-xl">The Grand Spectacle</h3><p className="mt-2 text-base leading-relaxed text-[#626054]">A creative culmination is being developed to bring together Kenya’s stories and artistic expression. The production and programme are not yet confirmed.</p></article>
        </div>
      </section>

      <section className="bg-[#e9dfca] px-5 py-14">
        <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-2">
          <article className="bg-white/75 p-6"><h3 className="font-serif text-xl text-[#182016]">Explore Kenya before and after the event</h3><p className="mt-3 text-base leading-relaxed text-[#626054]">Discover Kenya’s landscapes, wildlife, culture and coastal heritage, and plan a journey that extends beyond the event.</p><Link to="/discover" className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#76571f]">Discover Kenya <ArrowUpRight className="h-4 w-4" /></Link></article>
          <article className="bg-white/75 p-6"><ShieldCheck className="h-6 w-6 text-[#98702c]" /><h3 className="mt-4 font-serif text-xl text-[#182016]">Responsible wildlife experiences</h3><p className="mt-3 text-base leading-relaxed text-[#626054]">Event registration is separate from access to national parks, reserves and conservancies. Protected-area entry follows the relevant authorities’ rules, permits and arrangements.</p><Link to="/responsible-tourism" className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#76571f]">Visitor guidance <ArrowUpRight className="h-4 w-4" /></Link></article>
        </div>
      </section>

      <section className="bg-[#101810] px-5 py-14 text-center text-white">
        <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#e5c579]">AFRICA SPECTACLE · THE KENYA EXPERIENCE</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl sm:text-4xl">THE WORLD COMES ALIVE.</h2>
        <Link to="/book" className="mt-7 inline-flex min-h-12 items-center justify-center bg-[#e5c579] px-7 py-3 text-sm font-extrabold uppercase tracking-wider text-[#172116]">Register your interest</Link>
      </section>
    </div>
  );
}
