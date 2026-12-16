import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AFRICAN_COUNTRIES } from '../../data/african-countries';

const countrySlug = (name: string) => name.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function EventHero() {
  const navigate = useNavigate();

  return (
    <section className="relative isolate min-h-[min(760px,calc(100svh-136px))] overflow-hidden bg-[#090d0a] text-white" aria-label="AFRICA SPECTACLE — THE WORLD COMES TO WITNESS AFRICA">
      <div className="absolute inset-0 -z-20 bg-[#10150f]" />
      <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2400&q=85" alt="" aria-hidden="true" decoding="async" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-[4] bg-[linear-gradient(90deg,rgba(5,8,6,.91)_0%,rgba(8,12,8,.62)_48%,rgba(8,12,8,.20)_100%),linear-gradient(0deg,rgba(7,10,7,.88)_0%,transparent_62%)]" />
      <div className="absolute right-[7%] top-[12%] hidden w-[min(34vw,440px)] opacity-[.13] lg:block"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="spectacle-logo-glow w-full" /></div>
      <div className="relative mx-auto flex min-h-[min(760px,calc(100svh-136px))] max-w-[1600px] items-center px-5 py-16 sm:px-10 lg:px-16">
        <div className="max-w-5xl">
          <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.3em] text-gold-200 sm:text-xs">AFRICA SPECTACLE · THE WORLD COMES TO WITNESS AFRICA</p>
          <h1 className="max-w-5xl font-serif text-5xl font-medium uppercase leading-[.98] tracking-[.015em] text-[#fff8e8] sm:text-7xl lg:text-[104px]">Africa is<br/><span className="spectacle-gold-text">the story.</span></h1>
          <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-white/95 sm:text-3xl">A continent of extraordinary worlds. A living planet. Remarkable people. Civilisations, cultures, creativity, discovery and human achievement.</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">AFRICA SPECTACLE exists to bring the full wonder of Africa to the world — and to invite the world to experience it.</p>
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            <label className="block text-left"><span className="mb-2 block text-[9px] font-extrabold uppercase tracking-[.2em] text-[#f0d58f]">Choose a country</span><span className="relative block"><select defaultValue="" aria-label="Choose an African country" onChange={event => { if (event.target.value) navigate(`/countries/${event.target.value}`); }} className="h-12 w-full appearance-none border border-white/45 bg-[#101810]/90 px-4 pr-10 text-sm text-white outline-none transition focus:border-[#f0d58f]"><option value="" disabled className="text-[#182016]">Select a country profile</option>{AFRICAN_COUNTRIES.map(country => <option key={country.code} value={countrySlug(country.name)} className="text-[#182016]">{country.name}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f0d58f]" /></span></label>
            <label className="block text-left"><span className="mb-2 block text-[9px] font-extrabold uppercase tracking-[.2em] text-[#f0d58f]">Find an edition or event</span><span className="relative block"><select defaultValue="" aria-label="Choose an edition or event" onChange={event => { if (event.target.value) navigate(event.target.value); }} className="h-12 w-full appearance-none border border-white/45 bg-[#101810]/90 px-4 pr-10 text-sm text-white outline-none transition focus:border-[#f0d58f]"><option value="" disabled className="text-[#182016]">Select an edition or event</option><option value="/editions" className="text-[#182016]">Global editions calendar</option><option value="/editions/kenya-2027" className="text-[#182016]">THE KENYA EXPERIENCE · 2027</option><option value="/editions/kenya-2027/calendar" className="text-[#182016]">Kenya edition · 23–25 July 2027</option></select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f0d58f]" /></span></label>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/africa-spectacle" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#11150e] shadow-[0_0_30px_rgba(215,173,70,.18)] transition hover:brightness-110">About AFRICA SPECTACLE <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/editions/kenya-2027" className="inline-flex items-center gap-3 border border-white/65 px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-white/10">THE KENYA EXPERIENCE · 2027</Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[.16em] text-white/65"><span>Founding home: Kenya</span><span aria-hidden="true" className="text-gold-300">•</span><span>Inaugural edition: 23–25 July 2027</span></div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/90 to-transparent" />
    </section>
  );
}
