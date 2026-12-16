import { Link } from 'react-router-dom';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { EventHero } from '../components/common/EventHero';
import { useAfricanCountries } from '../hooks/useAfricanCountries';

const REGION_COPY: Record<string, string> = {
  'Northern Africa': 'Mediterranean shores, desert worlds, ancient civilisations and contemporary cities.',
  'Western Africa': 'Creative capitals, coastal communities, living heritage and enterprise.',
  'Central Africa': 'Rainforests, river systems, biodiversity and extraordinary cultural worlds.',
  'Eastern Africa': 'The Great Rift, the savannah, the Indian Ocean and remarkable human stories.',
  'Southern Africa': 'Distinct landscapes, cultures, innovation and shared natural heritage.',
};

export function HomePage() {
  const countriesQuery = useAfricanCountries();
  const countries = countriesQuery.data ?? [];
  const regions = [...new Set(countries.map(country => country.region_name))];

  return (
    <div className="bg-[#f7f2e8]">
      <EventHero />

      <section className="border-y border-[#c7a45d]/35 bg-[#0b100c] px-5 py-12 text-[#f8f0dc] sm:px-10 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] gap-8 md:grid-cols-3 md:gap-10">
          <div><p className="spectacle-eyebrow text-gold-300">01 · The platform</p><h2 className="mt-3 font-serif text-2xl sm:text-3xl">One country in the spotlight.</h2><p className="mt-3 text-sm leading-relaxed text-white/65">Each edition gives a host nation a distinct moment to present its full story to the world.</p></div>
          <div><p className="spectacle-eyebrow text-gold-300">02 · The story</p><h2 className="mt-3 font-serif text-2xl sm:text-3xl">Africa's story continues.</h2><p className="mt-3 text-sm leading-relaxed text-white/65">Country collections, films and discoveries remain part of a permanent Africa-wide platform.</p></div>
          <div><p className="spectacle-eyebrow text-gold-300">03 · The invitation</p><h2 className="mt-3 font-serif text-2xl sm:text-3xl">A world that takes part.</h2><p className="mt-3 text-sm leading-relaxed text-white/65">Visitors, communities, institutions, media and partners connect through one shared gateway.</p></div>
        </div>
      </section>

      <section className="grid bg-[#111810] text-[#f8f0dc] lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden sm:min-h-[520px]">
          <img src="https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&w=1800&q=85" alt="Wildebeest moving across the East African savannah" loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080c08]/75 via-transparent to-transparent"/>
          <span className="absolute bottom-6 left-6 text-xs font-bold uppercase tracking-[.18em] text-[#f2d58d]">The Great Migration · Serengeti–Mara ecosystem</span>
        </div>
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <p className="spectacle-eyebrow text-gold-300">The inaugural edition · Kenya · 23–25 July 2027</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">THE WORLD COMES TO WITNESS KENYA.</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">The Great Migration. A natural phenomenon without borders. Kenya's chapter of the shared Serengeti–Mara ecosystem anchors a wider national presentation of people, landscapes, culture, creativity, institutions and enterprise.</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">Wildlife movement and river crossings cannot be guaranteed on fixed dates. The experience is built around responsible witnessing, conservation and the wider story of Kenya.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/editions/kenya-2027" className="inline-flex items-center gap-2 bg-[#e5c579] px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#172016]">Explore the Kenya Experience <ArrowUpRight className="h-4 w-4"/></Link>
            <Link to="/editions/kenya-2027/attend" className="inline-flex items-center gap-2 border border-white/35 px-5 py-4 text-xs font-bold uppercase tracking-wider text-white">Attend</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2e8] px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <p className="spectacle-eyebrow">A continent of distinct worlds</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><h2 className="max-w-3xl font-serif text-4xl leading-tight text-[#182016] sm:text-6xl">Discover Africa.</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c5b50]">Explore the continent through its countries, people, civilisations, living planet, knowledge, creativity and enterprise.</p></div>
            <Link to="/countries" className="inline-flex shrink-0 items-center gap-2 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-wider text-[#6f501d]">All countries <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {regions.map((region, index) => <Link key={region} to="/countries" className="group min-h-[210px] border border-[#d8cdb6] bg-white p-5 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#9a7129]">0{index + 1} · Regional lens</p><h3 className="mt-5 font-serif text-2xl text-[#182016]">{region}</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">{REGION_COPY[region] ?? 'Explore the countries, people and distinctive stories of this region.'}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#77551f]">Explore <ArrowUpRight className="h-4 w-4"/></span>
            </Link>)}
          </div>
          {countriesQuery.isError && <p className="mt-4 text-sm text-[#766b57]">Country information is temporarily unavailable. The full country index remains accessible.</p>}
        </div>
      </section>

      <section className="grid overflow-hidden bg-[#3a1d3f] text-[#fff5ed] lg:grid-cols-[1.05fr_.95fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-[#ebaFA4]">A distinct editorial experience</p>
          <h2 className="mt-5 font-serif text-5xl tracking-tight sm:text-7xl">MOTHERLAND</h2>
          <p className="mt-6 max-w-xl font-serif text-2xl leading-snug">Mother Nature. Motherland. Humanity.</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">A continuing collection honouring women across generations, cultures, professions and nations: the women who nurture, teach, create, lead and build.</p>
          <Link to="/motherland" className="mt-8 inline-flex items-center gap-2 self-start border-b border-[#ebaFA4] pb-2 text-xs font-extrabold uppercase tracking-wider text-[#ffe0d8]">Enter MOTHERLAND <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
        <div className="relative min-h-[340px] sm:min-h-[500px]">
          <img src="https://sxjtwgwcxusxebweapod.supabase.co/storage/v1/object/public/gkme-public-media/motherland/motherland-hero.webp" alt="Women gathered together in the MOTHERLAND collection" loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#3a1d3f]/55 via-transparent to-transparent"/>
        </div>
      </section>

      <section className="bg-[#111810] px-5 py-16 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="spectacle-eyebrow text-gold-300">Films · Presentations · Live when available</p><h2 className="mt-4 font-serif text-4xl sm:text-6xl">Watch Africa.</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">A growing screen for the stories, films and presentations of AFRICA SPECTACLE. Live coverage will appear when scheduled and operational.</p></div>
            <Link to="/stories" className="inline-flex shrink-0 items-center gap-2 border-b border-gold-300 pb-2 text-xs font-extrabold uppercase tracking-wider text-gold-200">Explore films and stories <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <Link to="/stories" className="group relative flex min-h-[260px] items-end overflow-hidden bg-[#20271d] p-6"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85" alt="" className="absolute inset-0 h-full w-full object-cover opacity-65 transition group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent"/><div className="relative"><PlayCircle className="h-8 w-8 text-[#e5c579]"/><h3 className="mt-4 font-serif text-2xl">Africa visual stories</h3><p className="mt-2 text-sm text-white/70">People, places and the living planet.</p></div></Link>
            <Link to="/motherland" className="group relative flex min-h-[260px] items-end overflow-hidden bg-[#20271d] p-6"><img src="https://sxjtwgwcxusxebweapod.supabase.co/storage/v1/object/public/gkme-public-media/motherland/builders.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-65 transition group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent"/><div className="relative"><PlayCircle className="h-8 w-8 text-[#e5c579]"/><h3 className="mt-4 font-serif text-2xl">MOTHERLAND</h3><p className="mt-2 text-sm text-white/70">Portraits and stories of women.</p></div></Link>
            <Link to="/editions/kenya-2027" className="group relative flex min-h-[260px] items-end overflow-hidden bg-[#20271d] p-6"><img src="https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&w=1000&q=85" alt="" className="absolute inset-0 h-full w-full object-cover opacity-65 transition group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent"/><div className="relative"><PlayCircle className="h-8 w-8 text-[#e5c579]"/><h3 className="mt-4 font-serif text-2xl">The Kenya Experience</h3><p className="mt-2 text-sm text-white/70">The inaugural national edition.</p></div></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
