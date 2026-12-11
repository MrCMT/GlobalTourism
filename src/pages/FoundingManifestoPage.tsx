import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Leaf, Sparkles, Compass, PartyPopper } from 'lucide-react';
import { supabase } from '../services/supabase/client';

const foundingImage = 'https://images.pexels.com/photos/33687040/pexels-photo-33687040/free-photo-of-vibrant-cultural-festival-crowd-gathering-outdoors.jpeg?auto=compress&dpr=1&h=1400&w=2400';
const migrationImage = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2200&q=85';
const womenImages = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
];

const PILLARS = [
  { icon: Leaf, title: 'THE LIVING PLANET', text: 'Nature, wildlife, ecosystems, oceans, forests, rivers and extraordinary landscapes.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85', alt: 'African wildlife and open savannah landscape' },
  { icon: Heart, title: 'PEOPLE & CIVILISATIONS', text: 'Heritage, languages, knowledge, food, music, culture, identity and human expression.', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85', alt: 'People celebrating music and culture together' },
  { icon: Sparkles, title: 'HUMAN EXCELLENCE & INNOVATION', text: 'Science, technology, entrepreneurship, education, design, industry and achievement.', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85', alt: 'People collaborating on ideas and innovation' },
  { icon: Compass, title: 'DISCOVERY & EXPERIENCE', text: 'Destinations, journeys, cities, communities, hospitality and remarkable experiences.', image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85', alt: 'Aerial view of a destination and landscape' },
  { icon: PartyPopper, title: 'GLOBAL SPECTACLE', text: 'Festivals, gatherings, sport, performance, storytelling and shared global moments.', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85', alt: 'A large live gathering and performance' },
];

const REGIONS = [
  { id: 'north', name: 'Northern Africa', countries: 'Mediterranean shores, the Sahara and historic cities', text: 'Civilisations, desert worlds, architecture, ancient knowledge, coastal cities, food, craftsmanship and contemporary creativity.', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1400&q=85', alt: 'Historic North African architecture and desert landscape' },
  { id: 'west', name: 'Western Africa', countries: 'Atlantic coast, Sahel and vibrant urban centres', text: 'Music, fashion, festivals, storytelling, creative industries, craftsmanship, food and extraordinary urban energy.', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85', alt: 'West African cultural music and celebration' },
  { id: 'central', name: 'Central Africa', countries: 'The Congo Basin, great rivers and forest worlds', text: 'The Congo Basin, rivers, forests, biodiversity, powerful cultural expressions, artistic creativity and human ingenuity.', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85', alt: 'Dense tropical rainforest canopy' },
  { id: 'east', name: 'Eastern Africa', countries: 'The Great Lakes, Horn and Indian Ocean region', text: 'The Great Migration, highlands, lakes, coastlines, wildlife, cultural heritage, emerging cities and innovation.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85', alt: 'East African savannah and wildlife landscape' },
  { id: 'south', name: 'Southern Africa', countries: 'From the Zambezi to the Cape and the southern oceans', text: 'Dramatic landscapes, waterfalls, deserts, coastlines, wildlife, architecture, music, sport and creative excellence.', image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=85', alt: 'Southern African mountain and coastal landscape' },
];

function ManifestoImage({ src, alt, caption, className = '' }: { src: string; alt: string; caption: string; className?: string }) {
  return <figure className={`relative overflow-hidden bg-[#172018] ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12 text-[10px] tracking-wide text-white/75">{caption}</figcaption></figure>;
}

export function FoundingManifestoPage() {
  const [activeRegion, setActiveRegion] = useState('east');
  const foundingContent = useQuery({
    queryKey: ['founding-declaration-content'],
    queryFn: async () => {
      const [regionsResult, pillarsResult] = await Promise.all([
        supabase.from('founding_story_regions').select('slug,title,subheading,description,image_url,image_alt,display_order').eq('is_published', true).order('display_order'),
        supabase.from('founding_story_pillars').select('slug,title,description,image_url,image_alt,icon_key,display_order').eq('is_published', true).order('display_order'),
      ]);
      if (regionsResult.error) throw regionsResult.error;
      if (pillarsResult.error) throw pillarsResult.error;
      return { regions: regionsResult.data ?? [], pillars: pillarsResult.data ?? [] };
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  const hostCyclesQuery = useQuery({
    queryKey: ['africa-spectacle-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('africa_spectacle_host_cycles')
        .select('id,cycle_year,edition_number,country_code,country_name,proposed_month,status,summary,hero_image_url,hero_image_alt,image_source,image_rights_note')
        .eq('is_public', true)
        .order('cycle_year')
        .order('edition_number');
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  const regionItems = foundingContent.data?.regions.length
    ? foundingContent.data.regions.map(item => ({ id: item.slug, name: item.title, countries: item.subheading, text: item.description, image: item.image_url, alt: item.image_alt }))
    : REGIONS;
  const iconByKey = { leaf: Leaf, heart: Heart, sparkles: Sparkles, compass: Compass, 'party-popper': PartyPopper };
  const pillarItems = foundingContent.data?.pillars.length
    ? foundingContent.data.pillars.map(item => ({ title: item.title, text: item.description, image: item.image_url, alt: item.image_alt, icon: iconByKey[item.icon_key as keyof typeof iconByKey] ?? Sparkles }))
    : PILLARS;
  const region = regionItems.find(item => item.id === activeRegion) || regionItems[3] || REGIONS[3];
  const hostCycleItems = hostCyclesQuery.data?.length
    ? hostCyclesQuery.data.filter(item => item.cycle_year >= 2028)
    : [
        { id: 'south-africa-2028', cycle_year: 2028, edition_number: 1, country_code: 'ZA', country_name: 'South Africa', proposed_month: 7, status: 'proposed', summary: 'Proposed July 2028 host concept: South Africa’s coastlines, landscapes, cities, cultures, creative industries and human achievement.', hero_image_url: 'https://images.pexels.com/photos/4752433/pexels-photo-4752433.jpeg?auto=compress&cs=tinysrgb&w=1800', hero_image_alt: 'Aerial view of Cape Town coastline with Table Mountain in the background', image_source: 'Pexels · Wade Whitear', image_rights_note: 'Reference image; verify source and permissions before paid promotion.' },
        { id: 'ghana-2028', cycle_year: 2028, edition_number: 2, country_code: 'GH', country_name: 'Ghana', proposed_month: 12, status: 'proposed', summary: 'Proposed December 2028 host concept: Ghana’s history, music, festivals, design, craftsmanship, food, enterprise and contemporary creative energy.', hero_image_url: 'https://images.unsplash.com/photo-1660675134044-6f1990caba94?auto=format&fit=crop&w=1800&q=85', hero_image_alt: 'Ghanaian cultural celebration with dancers wearing colourful kente cloth and traditional beads', image_source: 'Unsplash', image_rights_note: 'Reference image; verify source and permissions before paid promotion.' },
      ];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];


  return <article className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[#080d09] text-white">
      <img src={foundingImage} alt="A diverse crowd gathered in celebration, representing the people and shared cultural life at the heart of Africa" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%]"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,8,5,.9),rgba(4,8,5,.32)),linear-gradient(0deg,rgba(4,8,5,.9),transparent_78%)]"/>
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 sm:px-10 lg:px-16 lg:pb-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#f0d38b] sm:text-xs">A founding declaration · AFRICA SPECTACLE</p>
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-[100px]">AFRICA IS<br/><span className="spectacle-gold-text">THE STORY.</span></h1>
        <p className="mt-7 max-w-3xl font-serif text-xl leading-relaxed text-white/90 sm:text-2xl">A continent of extraordinary worlds. A living planet. Remarkable people. Civilisations, cultures, creativity, discovery and human achievement.</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">AFRICA SPECTACLE exists to bring the full wonder of Africa to the world — and to invite the world to experience it.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#11150e]">Discover Kenya 2027 <ArrowUpRight className="h-4 w-4"/></Link><Link to="/participate" className="inline-flex items-center border border-white/55 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white hover:border-[#f4dc91] hover:text-[#f4dc91]">Be part of the movement</Link></div>
      </div>
    </section>

    <section className="bg-[#0b100c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28" aria-labelledby="why-the-world-gathers">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#d7ad46]">The question behind the founding</p>
        <h2 id="why-the-world-gathers" className="mt-5 max-w-5xl font-serif text-4xl leading-tight sm:text-6xl">The world knows how to gather around a great shared experience. <span className="spectacle-gold-text">What will bring the world together for Africa?</span></h2>
        <p className="mt-7 max-w-4xl text-base leading-[1.9] text-white/75 sm:text-lg">Great shared experiences bring the world together. Over time, they become part of the global calendar — attracting attention, participation, travel and connection. Africa has an extraordinary story of its own.</p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'THE FIFA WORLD CUP', line: 'Nations unite through football.', image: 'https://magnificence-agency.com/uploads/medias/fifa-world-cup-1600.webp', alt: 'World Cup trophy in a packed football stadium' },
            { name: 'THE OLYMPIC GAMES', line: 'The world celebrates human potential.', image: 'https://img.buzzfeed.com/buzzfeed-static/static/2026-02/11/17/subbuzz/YRBFgfMMr.jpg', alt: 'Athletes gathered in a spectacular Olympic stadium ceremony' },
            { name: 'GLOBAL MARATHONS', line: 'Cities welcome the world, one stride at a time.', image: 'https://etimg.etb2bimg.com/photo/121611285.cms', alt: 'Thousands of runners filling a city marathon route' },
            { name: 'WORLD RALLY & CULTURAL FESTIVALS', line: 'A destination becomes a global stage.', image: 'https://dirtfish-editorial.s3-accelerate.amazonaws.com/2023/07/UmJTaCex-SI202307210544-780x520.jpg', alt: 'World rally car racing past spectators on a gravel stage' },
          ].map((example, index) => <article key={example.name} className="group overflow-hidden border border-white/15 bg-white/[.035]">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#182019]">
              <img src={example.image} alt={example.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"/>
              <p className="absolute left-4 top-4 text-[10px] font-extrabold tracking-[.2em] text-white drop-shadow">0{index + 1} / GLOBAL REFERENCE</p>
            </div>
            <div className="min-h-[112px] p-4 sm:p-5">
              <h3 className="font-serif text-base leading-snug text-white sm:text-lg">{example.name}</h3>
              <p className="mt-2 text-xs font-semibold leading-snug text-[#f0d38b] sm:text-sm">{example.line}</p>
            </div>
          </article>)}
        </div>

        <div className="mt-14 grid gap-8 border-y border-[#d7ad46]/35 py-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#d7ad46]">The founding question</p><h3 className="mt-4 font-serif text-5xl leading-[1.05] sm:text-7xl">WHY NOT<br/><span className="spectacle-gold-text">AFRICA?</span></h3></div>
          <div className="space-y-5 text-base leading-[1.9] text-white/75">
            <p>Africa's natural wonders, living cultures, creativity, destinations and human achievement offer the foundations for an extraordinary shared experience.</p>
            <p>AFRICA SPECTACLE connects these stories through an enduring African identity and a recurring international occasion — inspired by global gatherings, but shaped by Africa's own character and possibilities.</p>
            <p className="font-serif text-2xl leading-relaxed text-[#f1d58b]">An African-founded global platform. An African story told on its own terms.</p>
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden border border-[#d7ad46]/30 bg-[#111810] lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div className="relative min-h-[250px] sm:min-h-[340px]">
            <img src="https://images.pexels.com/photos/33687040/pexels-photo-33687040/free-photo-of-vibrant-cultural-festival-crowd-gathering-outdoors.jpeg?auto=compress&dpr=1&h=750&w=1260" alt="A diverse crowd celebrating together at an outdoor cultural gathering" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-[#111810]/35"/>
          </div>
          <div className="flex flex-col justify-center gap-5 px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
            <p className="text-xs font-black uppercase tracking-[.3em] text-[#e2bd66]">AFRICA SPECTACLE</p>
            <p className="max-w-2xl font-serif text-2xl leading-tight text-white sm:text-3xl">An African-founded global platform and recurring international occasion, staged twice each year in two different African nations, approximately six months apart. Each edition brings the world's attention to Africa through its extraordinary natural wonders, people, cultures, destinations, creativity and human achievement.</p>
            <p className="max-w-2xl text-xs leading-relaxed text-white/60">Its continental vision connects regional experiences and stories. Its inaugural expression begins in Kenya in 2027, with the Great Migration at its centre.</p>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/experience" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#11150e]">See the first chapter · Kenya 2027 <ArrowUpRight className="h-4 w-4"/></Link>
          <Link to="/migration" className="inline-flex items-center gap-3 border border-white/35 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white hover:border-[#f4dc91] hover:text-[#f4dc91]">Discover the Great Migration <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>

    <section className="bg-[#0b100c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28" aria-labelledby="two-editions">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#d7ad46]">The platform beyond the inaugural year</p>
        <h2 id="two-editions" className="mt-5 max-w-5xl font-serif text-4xl leading-tight sm:text-6xl">Two editions. Two nations. <span className="spectacle-gold-text">One continuous African story.</span></h2>
        <p className="mt-7 max-w-4xl text-base leading-[1.9] text-white/75 sm:text-lg">Kenya 2027 establishes the founding chapter. From 2028, AFRICA SPECTACLE is designed to stage two international editions each year, in two different African nations, approximately six months apart. Between the live gatherings, the previous host country's story remains in the global spotlight while the next host prepares to welcome the world.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {hostCycleItems.map(item => (
            <article key={item.id} className="group overflow-hidden border border-[#d7ad46]/35 bg-[#121a13]">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#182019]">
                <img src={item.hero_image_url || ''} alt={item.hero_image_alt || `${item.country_name} landscape and cultural life`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/>
                <p className="absolute bottom-5 left-5 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#f3d88e]">Proposed host · {months[item.proposed_month - 1]} {item.cycle_year}</p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#d7ad46]">{item.country_code === 'ZA' ? 'Southern Africa' : item.country_code === 'GH' ? 'Western Africa' : 'Africa'}</p>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl">{item.country_name.toUpperCase()}</h3>
                <p className="mt-4 max-w-xl text-sm leading-[1.85] text-white/70">{item.summary}</p>
                <p className="mt-5 text-[9px] uppercase tracking-[.14em] text-white/40">Visual reference · {item.image_source || 'Source pending verification'}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[10px] leading-relaxed text-white/45">South Africa and Ghana are illustrative proposed host-country concepts for 2028. They are not confirmed host agreements or announced event commitments. The images are visual references; final campaign use requires source, licence and permission checks.</p>
        <div className="mt-14 grid gap-4 border-t border-white/15 pt-10 md:grid-cols-3">
          <article>
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#d7ad46]">01 · The live edition</p>
            <h3 className="mt-3 font-serif text-2xl">The world gathers.</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">A host nation takes centre stage through a distinctive international experience.</p>
          </article>
          <article>
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#d7ad46]">02 · The country legacy</p>
            <h3 className="mt-3 font-serif text-2xl">The story continues.</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">The 15-Minute Global Spotlight opens the door to deeper films, regional journeys and country explorations.</p>
          </article>
          <article>
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#d7ad46]">03 · The next host journey</p>
            <h3 className="mt-3 font-serif text-2xl">The next nation prepares.</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">During the same six-month period, host-country research, partnerships, storytelling and event readiness move forward.</p>
          </article>
        </div>
        <div className="mt-10 border-l-2 border-[#d7ad46] bg-white/[.035] px-6 py-6 sm:px-8">
          <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#d7ad46]">The continuous promise</p>
          <p className="mt-3 max-w-4xl font-serif text-2xl leading-relaxed text-white sm:text-3xl">One nation continues to be celebrated. Another prepares to be discovered. Africa never leaves the stage.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">A continent-wide canvas</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">One continent. Many regions. A thousand worlds.</h2>
          <p className="mt-6 text-sm leading-[1.9] text-white/70">AFRICA SPECTACLE is conceived as a distributed continental experience: a connected map of destinations, stories, cultural gatherings, natural wonders and opportunities. It is a long-term vision, not a claim that every country or region has already joined or scheduled an event.</p>
          <p className="mt-5 text-xs leading-relaxed text-[#e7cd91]/70">Explore five distinctive regional story worlds. These are creative lenses, not rigid political or cultural boundaries.</p>
          <div className="mt-8 space-y-2">
            {regionItems.map(item => <button key={item.id} type="button" onClick={() => setActiveRegion(item.id)} aria-pressed={activeRegion === item.id} className={`flex w-full items-center justify-between border px-4 py-3 text-left transition ${activeRegion === item.id ? 'border-[#d7ad46] bg-[#d7ad46]/10 text-[#f5dfa2]' : 'border-white/10 text-white/65 hover:border-white/30'}`}><span className="text-xs font-bold uppercase tracking-[.12em]">{item.name}</span><ArrowUpRight className="h-4 w-4"/></button>)}
          </div>
        </div>
        <div className="relative rounded-sm border border-[#d7ad46]/25 bg-[radial-gradient(ellipse_at_50%_45%,rgba(191,145,51,.16),transparent_68%)] p-4 sm:p-8">
          <svg viewBox="0 0 520 560" role="img" aria-label="Stylised map of Africa with five selectable regional lights" className="mx-auto h-auto w-full max-w-[500px]">
            <defs><linearGradient id="africaGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e4ac"/><stop offset=".5" stopColor="#b9852e"/><stop offset="1" stopColor="#f4d987"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <path d="M236 28 L287 42 318 70 354 84 382 118 414 143 426 180 411 211 430 240 405 272 397 313 375 350 359 398 332 435 307 493 278 530 254 500 238 462 213 426 194 388 173 361 155 325 126 297 104 262 83 232 92 198 76 174 91 145 114 122 128 93 159 74 183 45 210 31 Z" fill="url(#africaGold)" fillOpacity=".16" stroke="#d7ad46" strokeWidth="2.2"/>
            <path d="M236 28 L287 42 318 70 354 84 382 118 414 143 426 180 411 211 430 240 405 272 397 313 375 350 359 398 332 435 307 493 278 530 254 500 238 462 213 426 194 388 173 361 155 325 126 297 104 262 83 232 92 198 76 174 91 145 114 122 128 93 159 74 183 45 210 31 Z" fill="none" stroke="#f1d58c" strokeOpacity=".22" strokeWidth="1"/>
            <path d="M120 190 Q250 165 410 195 M110 270 Q250 245 400 280 M150 345 Q250 325 370 350" fill="none" stroke="#d7ad46" strokeOpacity=".25" strokeDasharray="4 7"/>
            {[
              {id:'north',x:246,y:116,label:'N'},
              {id:'west',x:157,y:242,label:'W'},
              {id:'central',x:253,y:287,label:'C'},
              {id:'east',x:333,y:262,label:'E'},
              {id:'south',x:277,y:423,label:'S'},
            ].map(pin => <g key={pin.id} onClick={() => setActiveRegion(pin.id)} role="button" tabIndex={0} aria-label={REGIONS.find(item => item.id === pin.id)?.name} onKeyDown={event => {if(event.key === 'Enter' || event.key === ' '){event.preventDefault();setActiveRegion(pin.id);}}} className="cursor-pointer">
              <circle cx={pin.x} cy={pin.y} r={activeRegion === pin.id ? 19 : 13} fill="#d7ad46" fillOpacity={activeRegion === pin.id ? .28 : .12} filter={activeRegion === pin.id ? 'url(#glow)' : undefined}/>
              <circle cx={pin.x} cy={pin.y} r={activeRegion === pin.id ? 7 : 5} fill={activeRegion === pin.id ? '#fff0bd' : '#d7ad46'} stroke="#fff0bd" strokeWidth="1.5"/>
              <text x={pin.x+13} y={pin.y+4} fontSize="10" fill="#f6e4ac" fontWeight="700">{pin.label}</text>
            </g>)}
            <circle cx="365" cy="278" r="7" fill="#f7e7ad" stroke="#fff" strokeWidth="1.5"/><circle cx="365" cy="278" r="18" fill="none" stroke="#f7e7ad" strokeOpacity=".8" strokeWidth="1.2"/><text x="384" y="282" fontSize="10" fill="#fff0bd" fontWeight="700">KENYA</text>
          </svg>
          <div className="mt-5 border-t border-[#d7ad46]/25 pt-5">
            <p className="text-[9px] font-extrabold uppercase tracking-[.25em] text-[#d7ad46]">Selected region</p>
            <h3 className="mt-2 font-serif text-2xl text-[#f7e7ad]">{region.name}</h3>
            <p className="mt-1 text-xs text-white/50">{region.countries}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{region.text}</p>
            <div className="mt-5 overflow-hidden"><img src={region.image} alt={region.alt} loading="lazy" decoding="async" className="h-48 w-full object-cover sm:h-56"/></div>
          </div>
          <p className="mt-5 text-[9px] leading-relaxed text-white/35">Illustrative regional concept map — not a political boundary map or a representation of confirmed country participation. Regional stories are not exhaustive.</p>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <p className="spectacle-eyebrow">The five spectacle pillars</p>
      <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">A collective experience built around what makes a place extraordinary.</h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {pillarItems.map(({icon:Icon,title,text,image,alt},index)=><article key={title} className="overflow-hidden border border-[#d9c9a7] bg-[#fbf7ee]"><div className="relative aspect-[4/3] overflow-hidden bg-[#172018]"><img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover"/></div><div className="p-5"><span className="text-[10px] font-extrabold tracking-[.2em] text-[#b68b37]">0{index+1}</span><Icon className="mt-4 h-6 w-6 text-[#98702c]"/><h3 className="mt-3 font-serif text-lg leading-snug">{title}</h3><p className="mt-3 text-xs leading-relaxed text-[#5b5a50]">{text}</p></div></article>)}
      </div>
    </section>

    <section className="grid min-h-[520px] bg-[#101810] text-[#f7f0df] lg:grid-cols-2">
      <ManifestoImage src={migrationImage} alt="A vast moving herd across the African plains" caption="The Great Migration · A shared Serengeti–Mara ecosystem" className="min-h-[360px] lg:min-h-[620px]"/>
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">The inaugural natural centrepiece</p>
        <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">THE INAUGURAL CHAPTER · 2027</p>
        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">THE WORLD COMES TO WITNESS KENYA.</h2>
        <p className="mt-3 font-serif text-2xl text-[#f1d58b]">The Great Migration. A natural phenomenon without borders.</p>
        <p className="mt-7 text-sm leading-[1.9] text-white/75">Kenya becomes the founding home of AFRICA SPECTACLE. The first chapter brings the world to the Kenyan Maasai Mara, within the shared Serengeti–Mara ecosystem, while opening a wider invitation to experience the country's natural, cultural and human wonders.</p>
        <p className="mt-5 text-sm leading-[1.9] text-white/75">The migration is not a performance scheduled for an audience. Wildlife movement and river crossings cannot be guaranteed on fixed dates. Our role is to invite the world to witness responsibly, respect wildlife and discover Kenya's wider natural and cultural wonders.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/migration" className="inline-flex items-center gap-3 border border-[#d9b65e] px-5 py-3 text-xs font-bold uppercase tracking-[.16em] text-[#f0d38b]">Explore the Great Migration <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[.16em] text-white/80">THE KENYA EXPERIENCE <ArrowUpRight className="h-4 w-4"/></Link></div>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div><p className="spectacle-eyebrow">The women of our world</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">To the women who help make the world a home for humanity.</h2></div>
        <div className="space-y-5 text-base leading-[1.9] text-[#55564c]"><p>We honour women across nations, generations and walks of life: mothers, daughters, teachers, farmers, artists, scientists, entrepreneurs, conservationists, workers, innovators and leaders.</p><p>We do not define women by a single role. We celebrate their dignity, freedom, knowledge, courage, creativity, leadership and contribution — and the right of every woman to shape her own future.</p><p>This is a dedication to women as a force in the story of humanity: not a footnote, not a symbol, but makers of the present and architects of what comes next.</p><Link to="/motherland" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#75551f]">Read the Motherland dedication <ArrowUpRight className="h-4 w-4"/></Link></div>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {womenImages.map((image,index)=><figure key={image} className="relative aspect-[4/5] overflow-hidden bg-[#172018]"><img src={image} alt={['Women collaborating in a professional setting','Women sharing ideas and building together','A woman contributing her expertise and leadership','A group of women working together'][index]} loading="lazy" decoding="async" className="h-full w-full object-cover"/></figure>)}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-[#777366]">A collective visual tribute — women across generations, professions and walks of life. Photography remains illustrative, not a claim to represent every woman or community.</p>
    </section>

    <section className="bg-[#0b120c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl"><p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">One shared home</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">ONE PLANET. MANY WORLDS. ONE SHARED FUTURE.</h2><p className="mt-8 max-w-4xl text-lg leading-[1.9] text-white/80">We may speak different languages, inherit different histories and live in different places. Yet we share one living planet and a future shaped by the choices we make together.</p><p className="mt-7 max-w-4xl text-lg leading-[1.9] text-white/80">AFRICA SPECTACLE invites the world to encounter Africa, celebrate its people and rediscover the connections that unite humanity.</p></div>
    </section>

    <section className="relative isolate overflow-hidden bg-[#f6f0e4] px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl text-center"><p className="spectacle-eyebrow">The founding commitment</p><h2 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">This is <span className="spectacle-gold-text">AFRICA SPECTACLE.</span></h2><p className="mx-auto mt-7 max-w-3xl font-serif text-2xl leading-relaxed text-[#34392f] sm:text-3xl">An African-founded global platform and recurring international occasion that brings the world’s attention to Africa through its extraordinary natural wonders, people, cultures, destinations, creativity and human achievement.</p><p className="mx-auto mt-7 max-w-3xl text-sm leading-relaxed text-[#626054]">Kenya is the permanent founding home. The inaugural expression takes place in 2027, with the Great Migration as its central natural story and Kenya's wider wonders as an invitation to discover more. The first chapter belongs to a much longer journey across Africa.</p><p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#626054]">The world will not only be invited to witness Africa. It will be invited to help shape the journey. Through THE WORLD CHOOSES, people everywhere can express which African destination they want to discover next. The public vote informs the conversation; every host decision remains grounded in local consent, consultation and readiness.</p><div className="mt-10 flex flex-wrap justify-center gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[#172116] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#f6e4b4] hover:bg-[#263526]">Kenya 2027 calendar <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border border-[#9c792f] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#684d1e]">Explore the experience <ArrowUpRight className="h-4 w-4"/></Link><Link to="/vote/next-africa-destination" className="inline-flex items-center gap-3 border border-[#9c792f] bg-[#e9dfc9] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#684d1e]">THE WORLD CHOOSES · Vote for the next destination <ArrowUpRight className="h-4 w-4"/></Link></div><div className="mt-12 flex items-center justify-center gap-3 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#80632c]"><Sparkles className="h-4 w-4"/> The World Comes to Witness Africa</div></div>
    </section>
  </article>;
}
