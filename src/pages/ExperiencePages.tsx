import { TicketPanel } from '../components/common/TicketPanel';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, CalendarDays, Globe2, Leaf, Music2, Sprout,
  Building2, Users, Plane, BedDouble, CarFront, Newspaper, Handshake,
  ShieldCheck, Camera, HeartHandshake, Search, SlidersHorizontal, X, MapPin,
} from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { KENYA_EXPERIENCE_DAYS } from '../data/kenya-experience';

type Row = {
  id: string;
  title?: string | null;
  description?: string | null;
  body?: string | null;
  activity_category?: string | null;
  venue_name?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
  exhibitor_name?: string | null;
  cultural_category?: string | null;
  county_id?: number | null;
  legal_name?: string | null;
  trading_name?: string | null;
  organisation_type?: string | null;
  town?: string | null;
  website?: string | null;
  name?: string | null;
  code?: string | null;
  opportunity_name?: string | null;
  sponsorship_tier?: string | null;
  indicative_value?: number | null;
  fee_amount?: number | null;
  currency?: string | null;
  capacity?: number | null;
  property_name?: string | null;
  accommodation_type?: string | null;
  indicative_price?: number | null;
  transport_type?: string | null;
  service_area?: string | null;
  passenger_capacity?: number | null;
  audience?: string | null;
  publish_at?: string | null;
  asset_type?: string | null;
  storage_path?: string | null;
};

function PageIntro({ eyebrow, title, lede, image }: { eyebrow: string; title: string; lede: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-savannah-950 text-sand-50">
      {image && <div className="absolute inset-0 -z-10 bg-cover bg-center opacity-20" style={{ backgroundImage: `url("${image}")` }} />}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(196,148,62,.22),transparent_55%)]" />
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.34em] text-gold-300 sm:text-xs">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-sand-100/80 sm:text-lg">{lede}</p>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-earth-600">{eyebrow}</p>}
      <h2 className="font-serif text-3xl text-savannah-950 sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 leading-relaxed text-charcoal-600">{text}</p>}
    </div>
  );
}

function PillarCard({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <article className="rounded-2xl border border-savannah-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-200 bg-gold-50 text-savannah-800"><Icon className="h-5 w-5" strokeWidth={1.6} /></span>
      <h3 className="font-serif text-xl text-savannah-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{body}</p>
    </article>
  );
}

function StatusNote({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-gold-300/70 bg-gold-50 px-5 py-4 text-sm leading-relaxed text-charcoal-700">{children}</div>;
}

function EmptyPublicState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-savannah-300 bg-sand-50 p-8 text-center">
      <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-savannah-700 shadow-sm"><CalendarDays className="h-5 w-5" /></span>
      <h3 className="font-serif text-xl text-savannah-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-charcoal-600">{text}</p>
    </div>
  );
}



export function GreatExperiencePage() {
  const edition = useQuery({
    queryKey: ['kenya-2027-public-edition'],
    queryFn: async () => {
      const { data, error } = await supabase.from('editions')
        .select('id').eq('edition_year', 2027).eq('edition_type', 'national').maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const programme = useQuery({
    queryKey: ['kenya-2027-published-programme', edition.data?.id],
    enabled: Boolean(edition.data?.id),
    queryFn: async () => {
      const { data, error } = await supabase.from('programme_activities')
        .select('id,title,description,activity_category,venue_name,starts_at,ends_at')
        .eq('edition_id', edition.data!.id)
        .eq('publication_status', 'published')
        .order('starts_at', { ascending: true }).limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  const principles = [
    { number: '01', title: 'Nature brings us together', text: 'The Great Migration is a remarkable natural event and the inaugural edition’s defining anchor. We present it with respect for wildlife, habitat and the wider Serengeti–Mara ecosystem.' },
    { number: '02', title: 'A country is its people', text: 'Kenya’s story belongs to its communities, generations, professions, languages, cultures and everyday lives. No single image or identity can represent the whole country.' },
    { number: '03', title: 'One country. Many worlds.', text: 'From the Mara to mountains, lakes, forests, arid lands, the Indian Ocean coast and cities, Kenya is a country of distinct landscapes and experiences.' },
    { number: '04', title: 'A nation shaping its future', text: 'Enterprise, agriculture, food, technology, design, creativity and innovation are part of Kenya’s story—not an afterthought to its natural heritage.' },
    { number: '05', title: 'The world is invited to participate', text: 'Visitors, communities, institutions, media, businesses and partners each have a meaningful place in this national presentation.' },
  ];

  return (
    <div className="bg-[#f7f6f2] text-[#202820]">
      <section className="relative isolate min-h-[440px] overflow-hidden bg-[#101813] text-[#f7f4ec] sm:min-h-[500px]">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg" alt="Wildebeest in the Maasai Mara landscape" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b120d]/95 via-[#0b120d]/65 to-[#0b120d]/20" />
        <div className="mx-auto flex min-h-[440px] max-w-6xl items-end px-4 py-10 sm:min-h-[500px] sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d2ad61]">AFRICA SPECTACLE · INAUGURAL NATIONAL EDITION</p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">THE WORLD COMES TO <span className="spectacle-gold-text">WITNESS KENYA.</span></h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">A national experience revealing the country beyond a single landmark: its living planet, people, cultures, landscapes, creativity, enterprise and future.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/25 pt-4">
              <span className="text-sm font-semibold tracking-wide">23–25 JULY 2027</span>
              <span className="hidden h-4 w-px bg-white/35 sm:block" />
              <span className="text-xs text-white/75">KENYA · INAUGURAL AFRICA SPECTACLE EDITION</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/editions/kenya-2027/attend" className="inline-flex items-center gap-2 bg-[#c7a354] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#172016]">Plan to attend <ArrowRight className="h-4 w-4" /></Link>
              <a href="#why-kenya" className="inline-flex items-center border border-white/45 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10">Understand the experience</a>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <section id="why-kenya" className="grid gap-5 border-b border-[#dedbd2] pb-7 md:grid-cols-[.9fr_1.1fr] md:gap-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Why Kenya · Why this inaugural edition</p>
            <h2 className="mt-2 max-w-lg font-serif text-3xl leading-tight sm:text-4xl">The Migration draws the eye. Kenya holds the story.</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#5f685e]">
            <p>The Great Migration gives the world a compelling reason to look towards Kenya. But the purpose of this experience is not to reduce a country to one natural spectacle. It is to use that moment of global attention to open a fuller encounter with Kenya.</p>
            <p>AFRICA SPECTACLE begins in Kenya with a national presentation that brings nature, people, place, culture, enterprise and possibility into one shared story. Kenya is the inaugural chapter; the wider platform will carry the distinct stories of other African countries in their own right.</p>
            <p className="font-semibold text-[#293329]">This is not only an invitation to visit Kenya. It is an invitation to see, understand and engage with Kenya.</p>
          </div>
        </section>

        <section className="py-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">The national story</p><h2 className="mt-1 font-serif text-3xl">One country. Many worlds.</h2></div>
            <Link to="/countries/kenya" className="text-xs font-semibold text-[#76591f] underline">Explore Kenya’s country profile <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
          </div>
          <div className="grid gap-px border border-[#e1ddd2] bg-[#e1ddd2] sm:grid-cols-2 lg:grid-cols-5">
            {principles.map(item => <article key={item.number} className="bg-white p-4">
              <span className="font-serif text-2xl text-[#b28a3e]">{item.number}</span>
              <h3 className="mt-3 font-serif text-lg leading-snug">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#687066]">{item.text}</p>
            </article>)}
          </div>
        </section>

        <section className="grid gap-5 border-y border-[#dedbd2] py-7 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="relative min-h-[260px] overflow-hidden bg-[#101813]">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg" alt="Wildebeest migration in the Maasai Mara" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b120d]/85 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#f0d58f]">The natural anchor · Kenya</p>
          </div>
          <p className="text-[10px] leading-relaxed text-[#7b8076]">Image: Kidoleeee / Wikimedia Commons · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" className="underline">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Maasai_Mara_Wildebeest_Migrations.jpg" target="_blank" rel="noreferrer" className="underline">Original image and licence</a>.</p>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">The Great Migration</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight">A living natural wonder. A shared responsibility.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#626b61]">The annual movement across the Serengeti–Mara ecosystem is one of nature’s extraordinary events. Kenya’s Maasai Mara is a vital part of this connected landscape. Its wildlife and habitats deserve careful, responsible witnessing.</p>
            <p className="mt-3 text-sm leading-relaxed text-[#626b61]">Wildlife movements vary with ecological and seasonal conditions. Specific sightings and river crossings cannot be guaranteed on fixed dates. The experience must never place spectacle above conservation, animal welfare or community respect.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/countries/kenya/living-planet/great-migration" className="text-xs font-semibold text-[#76591f] underline">Explore the Great Migration <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
              <Link to="/responsible-tourism" className="text-xs font-semibold text-[#76591f] underline">Responsible tourism principles</Link>
            </div>
          </div>
        </section>

        <section className="py-7">
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">23–25 July 2027 · Three-day concept</p>
            <h2 className="mt-1 font-serif text-3xl">Three days. One national story.</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#687066]">The three chapters describe the intended character of the inaugural gathering. They are not a confirmed schedule; venues, speakers, activities and timings will be announced only after formal confirmation.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {KENYA_EXPERIENCE_DAYS.map(day => <article key={day.id} className="border border-[#e1ddd2] bg-white">
              <div className="border-b border-[#e8e3d8] bg-[#f1eee6] px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">{day.dayLabel} · 2027</p>
                <h3 className="mt-1 font-serif text-xl">{day.chapter}</h3>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#667064]">{day.theme}</p>
              </div>
              <div className="p-4">
                <p className="text-sm leading-relaxed text-[#626b61]">{day.calendarDescription}</p>
                <ul className="mt-3 space-y-2">{day.calendarPoints.map(point => <li key={point} className="flex gap-2 text-xs leading-relaxed text-[#555f54]"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bd974e]" />{point}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </section>

        <section id="kenya-moment" className="overflow-hidden border border-[#27352a] bg-[#101813] text-[#f7f4ec]">
          <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d2ad61]">Saturday · 24 July 2027 · Signature concept</p>
              <h2 className="mt-2 font-serif text-4xl leading-tight">THE KENYA <span className="spectacle-gold-text">MOMENT.</span></h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">A proposed signature presentation bringing Kenya’s natural wonders, places, people, creativity and future into one continuous story.</p>
              <p className="mt-3 text-xs leading-relaxed text-white/55">This is a creative concept under development, not a confirmed stage or broadcast schedule.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <article className="border border-[#d2ad61]/35 bg-white/[.04] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#d2ad61]">Signature presentation concept</p>
                <p className="mt-2 font-serif text-4xl tabular-nums">15 <span className="text-sm">MIN</span></p>
                <p className="mt-2 text-xs leading-relaxed text-white/65">A proposed cinematic and live expression of the breadth of Kenya.</p>
              </article>
              <article className="border border-white/20 bg-white/[.04] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#d2ad61]">Shared global moment</p>
                <p className="mt-2 font-serif text-4xl tabular-nums">01 <span className="text-sm">MIN</span></p>
                <p className="mt-2 text-xs leading-relaxed text-white/65">A proposed synchronised invitation for audiences beyond the venue.</p>
              </article>
            </div>
          </div>
          <div className="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2 lg:grid-cols-5 sm:p-7">
            {[
              ['01', 'The land of wonders', 'The Mara, wildlife and Kenya’s natural heritage.'],
              ['02', 'Many worlds', 'Mountains, lakes, forests, arid lands, coast and cities.'],
              ['03', 'The people', 'Communities, heritage, generations and contemporary life.'],
              ['04', 'Building tomorrow', 'Agriculture, enterprise, creativity and innovation.'],
              ['05', 'The invitation', 'Kenya’s shared spirit and an invitation to the world.'],
            ].map(([number, title, text]) => <article key={number} className="border-l border-[#d2ad61]/50 pl-3">
              <span className="font-serif text-xl text-[#d2ad61]">{number}</span>
              <h3 className="mt-2 font-serif text-base">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/60">{text}</p>
            </article>)}
          </div>
        </section>

        <section className="grid gap-5 border-b border-[#dedbd2] py-7 md:grid-cols-[.85fr_1.15fr]">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">A national platform of participation</p><h2 className="mt-2 font-serif text-3xl">Many people. One shared invitation.</h2><p className="mt-3 text-sm leading-relaxed text-[#687066]">The Kenya Experience should create room for the country’s people and institutions to contribute to how Kenya is seen and understood.</p></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              ['Communities', 'Local voices and living heritage'],
              ['Counties', 'Distinct places and regional stories'],
              ['Institutions', 'National and public leadership'],
              ['Enterprise', 'Businesses, producers and innovators'],
              ['Culture', 'Artists, creators and cultural practitioners'],
              ['The world', 'Visitors, media and international partners'],
            ].map(([title, text]) => <article key={title} className="border border-[#e1ddd2] bg-white p-3"><h3 className="font-serif text-base">{title}</h3><p className="mt-1 text-[11px] leading-relaxed text-[#687066]">{text}</p></article>)}
          </div>
        </section>

        <section className="py-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Official programme</p><h2 className="mt-1 font-serif text-2xl">Confirmed activities</h2></div>
            <Link to="/editions/kenya-2027/calendar" className="text-xs font-semibold text-[#76591f] underline">Programme updates <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
          </div>
          {edition.isLoading || programme.isLoading ? <div className="h-20 animate-pulse border border-[#e1ddd2] bg-white" /> : edition.error || programme.error ? <div className="border border-[#e1ddd2] bg-white p-4 text-sm text-[#687066]">Published programme information is temporarily unavailable. Please try again later.</div> : !edition.data ? <div className="border border-dashed border-[#d8d4c9] bg-white p-5"><h3 className="font-serif text-lg">The Kenya 2027 edition record is being prepared.</h3><p className="mt-1 text-sm text-[#687066]">No programme can be shown until the national edition is available.</p></div> : programme.data?.length ? (
            <div className="grid gap-3 md:grid-cols-2">{programme.data.map(item => <article key={item.id} className="border border-[#e1ddd2] bg-white p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#98702c]">{item.activity_category}</p><h3 className="mt-1 font-serif text-lg">{item.title}</h3>{item.description && <p className="mt-2 text-xs leading-relaxed text-[#687066]">{item.description}</p>}{item.venue_name && <p className="mt-2 text-[11px] text-[#7a8076]">{item.venue_name}</p>}</article>)}</div>
          ) : <div className="border border-dashed border-[#d8d4c9] bg-white p-5"><h3 className="font-serif text-lg">The official programme is in development.</h3><p className="mt-1 text-sm text-[#687066]">No activities have been published for the Kenya 2027 edition. Confirmed activities will appear here after approval. The three-day themes and signature concept above are not confirmed programme entries.</p></div>}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 border border-[#d7c49d] bg-[#eee7d8] p-5">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">23–25 July 2027 · Kenya</p><h2 className="mt-1 font-serif text-2xl">Be part of the inaugural experience.</h2><p className="mt-1 text-xs text-[#687066]">Participation details and official arrangements are published separately.</p></div>
          <div className="flex flex-wrap gap-2">
            <Link to="/editions/kenya-2027/attend" className="inline-flex items-center gap-2 bg-[#c7a354] px-4 py-3 text-xs font-bold text-[#172016]">Attend <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/editions/kenya-2027/partners" className="inline-flex items-center gap-2 border border-[#bca875] px-4 py-3 text-xs font-semibold text-[#5d471d]">Partnership</Link>
            <Link to="/editions/kenya-2027/media" className="inline-flex items-center gap-2 border border-[#bca875] px-4 py-3 text-xs font-semibold text-[#5d471d]">Media</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
const DESTINATIONS = [
  { name: 'Maasai Mara', region: 'South-west Kenya', type: 'Wildlife & migration', category: 'Wildlife', detail: 'The Kenyan chapter of the Serengeti–Mara ecosystem and a defining wildlife landscape.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg', alt: 'Wildebeest moving through the Maasai Mara migration landscape' },
  { name: 'Amboseli', region: 'Kajiado County', type: 'Wildlife & landscapes', category: 'Wildlife', detail: 'Open plains, wetlands and views towards Mount Kilimanjaro across the border.', image: 'https://images.unsplash.com/photo-1745526180300-443ef46e6a73?auto=format&fit=crop&w=1800&q=85', alt: 'African elephant in a natural savannah habitat' },
  { name: 'Tsavo', region: 'South-eastern Kenya', type: 'Wilderness', category: 'Wildlife', detail: 'A vast wilderness landscape of distinctive ecosystems, wildlife and volcanic terrain.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85', alt: 'Wide African wilderness landscape' },
  { name: 'Samburu', region: 'Northern Kenya', type: 'Wildlife & culture', category: 'Wildlife', detail: 'Arid-country landscapes, riverine habitats and distinctive northern Kenyan heritage.', image: 'https://images.unsplash.com/photo-1756475471671-48813cf5ea5b?auto=format&fit=crop&w=1800&q=85', alt: 'African savannah at sunrise' },
  { name: 'Lake Nakuru & the Rift Valley', region: 'Rift Valley', type: 'Lakes & escarpments', category: 'Nature', detail: 'A dramatic landscape of lakes, escarpments, wildlife habitats and highland scenery.', image: 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&w=1800&q=85', alt: 'Wide East African plains' },
  { name: 'Mount Kenya', region: 'Central Kenya', type: 'Mountain adventure', category: 'Adventure', detail: 'High-altitude landscapes, forest ecosystems and one of Africa’s great mountain environments.', image: 'https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1800&q=85', alt: 'Natural landscape in East Africa' },
  { name: 'Kenyan Coast', region: 'Indian Ocean', type: 'Coast & heritage', category: 'Coast & heritage', detail: 'Indian Ocean beaches, Swahili heritage, marine experiences and historic coastal towns.', image: 'https://images.unsplash.com/photo-1691161510065-298039a5b51b?auto=format&fit=crop&w=1800&q=85', alt: 'Palm-lined Indian Ocean coastline' },
  { name: 'Nairobi', region: 'Capital region', type: 'City & culture', category: 'Cities & culture', detail: 'A dynamic capital with urban culture, enterprise, national institutions and a remarkable wildlife setting.', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=85', alt: 'African city and culture' },
];

const DESTINATION_CATEGORIES = ['All places', 'Wildlife', 'Nature', 'Adventure', 'Coast & heritage', 'Cities & culture'];

export function DiscoverKenyaPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All places');
  const visibleDestinations = useMemo(() => {
    const term = query.trim().toLowerCase();
    return DESTINATIONS.filter(place =>
      (category === 'All places' || place.category === category) &&
      (!term || [place.name, place.region, place.type, place.detail].some(value => value.toLowerCase().includes(term)))
    );
  }, [query, category]);

  return (
    <div>
      <PageIntro eyebrow="Destination discovery" title="Find the places that make Kenya extraordinary." lede="Explore Kenya’s wildlife landscapes, mountains, lakes, coast and cities. This is the first national destination collection within AFRICA SPECTACLE’s wider African discovery platform." />
      <section className="mx-auto max-w-content px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-savannah-200 pb-4">
          <div><h2 className="font-serif text-2xl text-savannah-950 sm:text-[28px]">Explore destinations</h2><p className="mt-1 text-xs text-charcoal-500">Kenya · Published editorial highlights</p></div>
          <span className="text-xs tabular-nums text-charcoal-500">{visibleDestinations.length} places</span>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_auto] md:items-center">
          <label className="relative block"><span className="sr-only">Search destinations</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search places, landscapes or regions" className="h-10 w-full rounded-md border border-savannah-200 bg-white pl-9 pr-9 text-sm outline-none focus:border-gold-500"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-charcoal-500"><X className="h-4 w-4"/></button>}</label>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1" aria-label="Filter destinations by type"><SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-charcoal-500"/>{DESTINATION_CATEGORIES.map(item => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'shrink-0 rounded-full bg-savannah-900 px-3 py-2 text-[10px] font-semibold text-white' : 'shrink-0 rounded-full border border-savannah-200 bg-white px-3 py-2 text-[10px] font-medium text-charcoal-600 hover:border-gold-500'}>{item}</button>)}</div>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-charcoal-500">These are editorial destination highlights, not a directory of approved tour operators or confirmation of event-organised excursions. Check current access, conservation rules and travel conditions before visiting.</p>
        {visibleDestinations.length ? <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleDestinations.map((destination, index) => <Link to={`/countries/kenya/places/${destination.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} key={destination.name} className="group overflow-hidden rounded-xl border border-savannah-200 bg-white transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-500">
            <div className="relative aspect-[5/3] overflow-hidden bg-savannah-900"><img src={destination.image} alt={destination.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"/><div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"/><span className="absolute bottom-2.5 left-3 text-[9px] font-semibold uppercase tracking-[.15em] text-white">KENYA · 0{index + 1}</span></div>
            <div className="p-4"><p className="text-[10px] font-semibold uppercase tracking-[.13em] text-earth-600">{destination.type}</p><h3 className="mt-1.5 font-serif text-[19px] leading-tight text-savannah-950">{destination.name}</h3><p className="mt-1 flex items-center gap-1 text-[11px] text-charcoal-500"><MapPin className="h-3 w-3"/>{destination.region}</p><p className="mt-2.5 text-[12px] leading-[1.6] text-charcoal-600">{destination.detail}</p><span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-earth-700">Explore destination <ArrowRight className="h-3 w-3"/></span></div>
          </Link>)}
        </div> : <div className="mt-5 rounded-xl border border-dashed border-savannah-300 bg-sand-50 px-5 py-10 text-center"><h3 className="font-serif text-xl text-savannah-950">No destinations found</h3><p className="mt-1 text-sm text-charcoal-500">Try another search or clear the selected category.</p><button type="button" onClick={() => { setQuery(''); setCategory('All places'); }} className="mt-3 text-xs font-semibold text-earth-700 underline underline-offset-4">Reset filters</button></div>}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-savannah-200 pt-4"><p className="max-w-2xl text-[11px] leading-relaxed text-charcoal-500">This collection currently presents selected Kenyan destinations. Other national collections will be introduced as verified destination content is approved for publication.</p><Link to="/countries" className="text-[11px] font-semibold uppercase tracking-[.12em] text-earth-700 underline underline-offset-4">Explore all African countries <ArrowRight className="ml-1 inline h-3 w-3"/></Link></div>
      </section>
    </div>
  );
}


const destinationSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function DestinationDetailPage() {
  const { destinationSlug: selectedSlug } = useParams<{ destinationSlug: string }>();
  const destination = DESTINATIONS.find(place => destinationSlug(place.name) === selectedSlug);

  if (!destination) {
    return <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8"><h1 className="font-serif text-3xl text-savannah-950">Destination not found</h1><p className="mt-2 text-sm text-charcoal-600">This destination is not part of the current published Kenya collection.</p><Link to="/countries/kenya/places" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-earth-700">Back to destinations <ArrowRight className="h-4 w-4"/></Link></section>;
  }

  return (
    <div className="bg-sand-50">
      <div className="border-b border-savannah-200 bg-white">
        <div className="mx-auto flex max-w-content items-center gap-2 px-4 py-3 text-xs text-charcoal-500 sm:px-6 lg:px-8">
          <Link to="/countries" className="hover:text-earth-700">Africa</Link><span>/</span><Link to="/countries/kenya" className="hover:text-earth-700">Kenya</Link><span>/</span><Link to="/countries/kenya/places" className="hover:text-earth-700">Destinations</Link><span>/</span><span className="text-savannah-900">{destination.name}</span>
        </div>
      </div>
      <section className="relative isolate min-h-[300px] overflow-hidden bg-savannah-950 text-white sm:min-h-[370px]">
        <img src={destination.image} alt={destination.alt} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101810]/95 via-[#101810]/70 to-[#101810]/20"/>
        <div className="mx-auto flex min-h-[300px] max-w-content items-end px-4 py-9 sm:min-h-[370px] sm:px-6 sm:py-12 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-gold-300">{destination.type} · {destination.region}</p>
            <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">{destination.name}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{destination.detail}</p>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-content gap-7 px-4 py-7 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8">
        <div className="space-y-6">
          <article className="rounded-xl border border-savannah-200 bg-white p-5 sm:p-6">
            <h2 className="font-serif text-2xl text-savannah-950">About {destination.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-700">{destination.detail} This destination is presented as part of Kenya’s wider natural and cultural geography. Its character, landscapes and visitor considerations should be understood in their local context.</p>
            <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-sand-100 px-3 py-1.5 text-xs text-charcoal-700">{destination.category}</span><span className="rounded-full bg-sand-100 px-3 py-1.5 text-xs text-charcoal-700">{destination.region}</span></div>
          </article>
          <article className="rounded-xl border border-savannah-200 bg-white p-5 sm:p-6">
            <h2 className="font-serif text-xl text-savannah-950">Before you visit</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal-700">
              <li>Confirm current access arrangements, conservation requirements and any permits with the relevant authorities.</li>
              <li>Check seasonal conditions, local guidance and transport arrangements before setting out.</li>
              <li>Respect local communities, cultural protocols, wildlife and protected habitats.</li>
            </ul>
          </article>
          <div className="rounded-xl border border-gold-300/60 bg-gold-50 p-4 text-xs leading-relaxed text-charcoal-700">AFRICA SPECTACLE provides destination discovery information. This page does not confirm tour availability, operator approval, accommodation, prices, access permissions or event-organised excursions.</div>
        </div>
        <aside className="h-fit rounded-xl border border-savannah-200 bg-white p-5 lg:sticky lg:top-24">
          <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-earth-600">Destination overview</p>
          <dl className="mt-4 space-y-3 text-sm"><div><dt className="text-xs text-charcoal-500">Country</dt><dd className="mt-0.5 font-medium text-savannah-950">Kenya</dd></div><div><dt className="text-xs text-charcoal-500">Region</dt><dd className="mt-0.5 font-medium text-savannah-950">{destination.region}</dd></div><div><dt className="text-xs text-charcoal-500">Interest</dt><dd className="mt-0.5 font-medium text-savannah-950">{destination.type}</dd></div></dl>
          <Link to="/countries/kenya/places" className="mt-5 flex min-h-10 items-center justify-center gap-2 rounded-md bg-savannah-900 px-4 text-xs font-semibold text-white hover:bg-savannah-800">Explore more destinations <ArrowRight className="h-3.5 w-3.5"/></Link>
        </aside>
      </section>
    </div>
  );
}


const EXPERIENCE_COLLECTION = [
  { title: 'Wildlife & the living planet', category: 'Wildlife', region: 'Across Kenya', description: 'Explore wildlife habitats, conservation landscapes and the ecological stories that connect Kenya’s protected areas.', tags: 'wildlife conservation nature safari', icon: Leaf, href: '/countries/kenya/experiences/wildlife-living-planet' },
  { title: 'Nature & landscapes', category: 'Nature', region: 'Across Kenya', description: 'Discover mountains, lakes, forests, escarpments, savannahs and the country’s varied natural environments.', tags: 'mountain lake forest landscape rift valley', icon: Globe2, href: '/countries/kenya/experiences/nature-landscapes' },
  { title: 'Outdoor & adventure', category: 'Adventure', region: 'Across Kenya', description: 'Find the landscapes associated with walking, climbing, outdoor exploration and active travel. Check local conditions and permissions before planning an activity.', tags: 'hiking climbing walking outdoor adventure', icon: MapPin, href: '/countries/kenya/experiences/outdoor-adventure' },
  { title: 'Coast & ocean', category: 'Coast', region: 'Indian Ocean', description: 'Explore coastal places, marine environments, historic towns and the cultures shaped by the Indian Ocean.', tags: 'beach ocean marine coast swahili', icon: Globe2, href: '/countries/kenya/experiences/coast-ocean' },
  { title: 'Culture & living heritage', category: 'Culture', region: 'Across Kenya', description: 'Encounter Kenya through its communities, languages, heritage, creative expression and contemporary cultural life.', tags: 'culture people heritage music dance art', icon: Users, href: '/countries/kenya/experiences/culture-living-heritage' },
  { title: 'Food & regional flavours', category: 'Food', region: 'Across Kenya', description: 'Explore food traditions, regional ingredients, markets and the people and places behind Kenya’s diverse food cultures.', tags: 'food cuisine markets ingredients agriculture', icon: Sprout, href: '/countries/kenya/experiences/food-regional-flavours' },
  { title: 'Cities & contemporary life', category: 'Cities', region: 'Urban Kenya', description: 'Discover Kenya’s urban centres through creativity, enterprise, architecture, institutions and everyday life.', tags: 'city urban creativity enterprise architecture', icon: Building2, href: '/countries/kenya/experiences/cities-contemporary-life' },
  { title: 'Community & conservation', category: 'Community', region: 'Across Kenya', description: 'Learn about the relationship between local communities, stewardship, livelihoods and the conservation of natural heritage.', tags: 'community conservation stewardship livelihoods', icon: HeartHandshake, href: '/countries/kenya/experiences/community-conservation' },
];
const EXPERIENCE_FILTERS = ['All experiences', 'Wildlife', 'Nature', 'Adventure', 'Coast', 'Culture', 'Food', 'Cities', 'Community'];

export function ExperienceExplorerPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All experiences');
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return EXPERIENCE_COLLECTION.filter(item =>
      (filter === 'All experiences' || item.category === filter) &&
      (!term || [item.title, item.category, item.region, item.description, item.tags].some(value => value.toLowerCase().includes(term)))
    );
  }, [query, filter]);

  return (
    <div className="bg-sand-50">
      <PageIntro eyebrow="Experience discovery · Kenya" title="Explore Kenya through its experiences." lede="From wildlife and natural landscapes to culture, food, coastal life and contemporary enterprise, explore the different ways to understand Kenya. These are discovery themes, not confirmed tours or bookable activities." />
      <section className="mx-auto max-w-content px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-savannah-200 pb-4">
          <div><h2 className="font-serif text-2xl text-savannah-950">Browse experiences</h2><p className="mt-1 text-xs text-charcoal-500">Editorial discovery themes · Kenya</p></div>
          <span className="text-xs tabular-nums text-charcoal-500">{results.length} themes</span>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_auto] md:items-center">
          <label className="relative block"><span className="sr-only">Search experiences</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search experiences, interests or places" className="h-10 w-full rounded-md border border-savannah-200 bg-white pl-9 pr-9 text-sm outline-none focus:border-gold-500"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400"><X className="h-4 w-4"/></button>}</label>
          <button type="button" onClick={() => { setQuery(''); setFilter('All experiences'); }} className="h-10 rounded-md border border-savannah-200 bg-white px-3 text-xs font-semibold text-savannah-800 hover:bg-savannah-50">Reset filters</button>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Filter experiences">
          {EXPERIENCE_FILTERS.map(item => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`shrink-0 rounded-full border px-3 py-2 text-xs font-medium transition ${filter === item ? 'border-savannah-900 bg-savannah-900 text-white' : 'border-savannah-200 bg-white text-charcoal-700 hover:border-gold-500'}`}>{item}</button>)}
        </div>
        {results.length ? <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {results.map(item => { const Icon = item.icon; return <article key={item.title} className="flex min-h-[190px] flex-col rounded-xl border border-savannah-200 bg-white p-4 transition hover:border-gold-400 hover:shadow-sm">
            <div className="flex items-start justify-between gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold-50 text-savannah-800"><Icon className="h-4 w-4" strokeWidth={1.7}/></span><span className="text-[10px] font-medium uppercase tracking-wider text-charcoal-400">{item.region}</span></div>
            <h3 className="mt-4 font-serif text-lg leading-snug text-savannah-950">{item.title}</h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-charcoal-600">{item.description}</p>
            <Link to={item.href} className="mt-4 inline-flex items-center gap-1 border-t border-savannah-100 pt-3 text-xs font-semibold text-savannah-800 hover:text-earth-700">Explore related stories <ArrowRight className="h-3 w-3"/></Link>
          </article>; })}
        </div> : <div className="mt-5 rounded-xl border border-dashed border-savannah-300 bg-white p-8 text-center"><h3 className="font-serif text-lg text-savannah-950">No matching experiences</h3><p className="mt-1 text-sm text-charcoal-600">Try another search or clear the selected filter.</p><button type="button" onClick={() => { setQuery(''); setFilter('All experiences'); }} className="mt-4 text-xs font-semibold text-savannah-800 underline">Clear search and filters</button></div>}
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <Link to="/countries/kenya/places" className="flex items-center justify-between rounded-xl border border-savannah-200 bg-white p-4 hover:border-gold-400"><span><span className="block text-xs text-charcoal-500">Explore the country</span><span className="mt-1 block font-serif text-lg text-savannah-950">Kenya destinations</span></span><ArrowRight className="h-4 w-4 text-earth-700"/></Link>
          <Link to="/countries/kenya/culture" className="flex items-center justify-between rounded-xl border border-savannah-200 bg-white p-4 hover:border-gold-400"><span><span className="block text-xs text-charcoal-500">People & identity</span><span className="mt-1 block font-serif text-lg text-savannah-950">Culture & food</span></span><ArrowRight className="h-4 w-4 text-earth-700"/></Link>
        </div>
        <p className="mt-5 text-[11px] leading-relaxed text-charcoal-500">Experience themes provide editorial discovery only. They do not confirm a specific operator, excursion, admission, price, availability, safety condition or event inclusion. Confirm arrangements with the relevant authorised provider before travel.</p>
      </section>
    </div>
  );
}


const EXPERIENCE_DETAILS = [
  { slug: 'wildlife-living-planet', title: 'Wildlife & the living planet', category: 'Wildlife', icon: Leaf, intro: 'Explore Kenya’s wildlife landscapes as connected living systems: habitats, species, conservation areas and the people working to protect them.', focus: ['Protected areas and wildlife habitats','Conservation, stewardship and community relationships','Seasonal ecology and responsible wildlife viewing'], planning: ['Use current guidance from the relevant park, reserve or conservancy authority.','Follow access rules, wildlife distances and guide instructions.','Wildlife movements are natural and cannot be guaranteed at a particular place or date.'], related: 'destinations', relatedLabel: 'Explore Kenya destinations' },
  { slug: 'nature-landscapes', title: 'Nature & landscapes', category: 'Nature', icon: Globe2, intro: 'Discover the variety of Kenya’s physical geography, from highlands and forests to lakes, escarpments, savannah and the Indian Ocean coast.', focus: ['Mountains, forests and highland environments','Lakes, wetlands, rivers and the Rift Valley','Savannah, coastal and marine landscapes'], planning: ['Check weather and seasonal conditions for the specific area.','Confirm trail, park and site access with the responsible authority.','Choose local guidance appropriate to the terrain and activity.'], related: 'destinations', relatedLabel: 'Explore Kenya destinations' },
  { slug: 'outdoor-adventure', title: 'Outdoor & adventure', category: 'Adventure', icon: MapPin, intro: 'Explore Kenya’s outdoor settings through walking, climbing and other active ways of experiencing its landscapes. Specific activities depend on local permissions, conditions and qualified providers.', focus: ['Walking routes and nature trails','Mountain and highland environments','Outdoor exploration in approved areas'], planning: ['Assess your experience, fitness and equipment needs honestly.','Confirm route conditions, permits and qualified guiding before departure.','Do not assume an activity is available at every destination.'], related: 'destinations', relatedLabel: 'Explore relevant destinations' },
  { slug: 'coast-ocean', title: 'Coast & ocean', category: 'Coast', icon: Globe2, intro: 'Explore Kenya’s Indian Ocean coastline through coastal landscapes, marine environments, historic settlements and the cultures shaped by maritime exchange.', focus: ['Coastal towns and Swahili heritage','Marine and shoreline environments','Island landscapes and ocean-facing communities'], planning: ['Check tide, weather and marine conditions before water-based activities.','Respect local customs and protected marine areas.','Confirm boat transfers and services directly with authorised local providers.'], related: 'destinations', relatedLabel: 'Explore coastal destinations' },
  { slug: 'culture-living-heritage', title: 'Culture & living heritage', category: 'Culture', icon: Users, intro: 'Understand Kenya through its many communities, languages, histories, creative practices and living cultural expressions. Communities should be represented on their own terms.', focus: ['Community histories, languages and knowledge','Music, performance, craft and contemporary creativity','Cultural places, heritage and intergenerational practice'], planning: ['Seek community-led interpretation and permission where appropriate.','Ask before photographing people, ceremonies or private spaces.','Approach cultural practices with respect rather than treating them as performances on demand.'], related: 'culture', relatedLabel: 'Explore culture & food' },
  { slug: 'food-regional-flavours', title: 'Food & regional flavours', category: 'Food', icon: Sprout, intro: 'Explore the people, ingredients, food systems and regional traditions that shape Kenya’s culinary landscape, from local markets to contemporary kitchens.', focus: ['Regional dishes and food traditions','Local ingredients, producers and markets','Food enterprise, preparation and contemporary creativity'], planning: ['Ask about ingredients and preparation where dietary needs or allergies matter.','Respect market and community photography etiquette.','Verify opening times and service details directly before visiting.'], related: 'culture', relatedLabel: 'Explore culture & food' },
  { slug: 'cities-contemporary-life', title: 'Cities & contemporary life', category: 'Cities', icon: Building2, intro: 'Discover Kenya’s urban centres through enterprise, architecture, institutions, design, food, culture and the everyday life of their communities.', focus: ['Creative districts, museums and cultural spaces','Enterprise, innovation and contemporary production','Urban public spaces and local neighbourhood stories'], planning: ['Allow realistic transfer time; urban traffic can change journey durations.','Check current opening hours and visitor arrangements with each venue.','Use reliable local transport information and normal city travel precautions.'], related: 'business', relatedLabel: 'Explore Kenyan enterprise' },
  { slug: 'community-conservation', title: 'Community & conservation', category: 'Community', icon: HeartHandshake, intro: 'Explore the relationships between local communities, livelihoods, stewardship and the long-term care of Kenya’s natural and cultural heritage.', focus: ['Community conservation and local stewardship','Livelihoods connected to landscapes and heritage','Locally led knowledge, initiatives and enterprise'], planning: ['Prioritise initiatives with clear local leadership and consent.','Understand where fees or contributions go before participating.','Do not assume a community visit or programme is open without confirmation.'], related: 'destinations', relatedLabel: 'Explore Kenya destinations' },
];

export function ExperienceDetailPage() {
  const { experienceSlug } = useParams<{ experienceSlug: string }>();
  const experience = EXPERIENCE_DETAILS.find(item => item.slug === experienceSlug);
  if (!experience) return <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8"><h1 className="font-serif text-3xl text-savannah-950">Experience not found</h1><p className="mt-2 text-sm text-charcoal-600">This experience is not part of the current Kenya discovery collection.</p><Link to="/countries/kenya/experiences" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-earth-700">Back to experiences <ArrowRight className="h-4 w-4"/></Link></section>;
  const Icon = experience.icon;
  const relatedHref = experience.related === 'culture' ? '/countries/kenya/culture' : experience.related === 'business' ? '/countries/kenya/business' : '/countries/kenya/places';
  return (
    <div className="bg-sand-50">
      <div className="border-b border-savannah-200 bg-white"><div className="mx-auto flex flex-wrap items-center gap-2 px-4 py-3 text-xs text-charcoal-500 sm:px-6 lg:px-8"><Link to="/countries" className="hover:text-earth-700">Africa</Link><span>/</span><Link to="/countries/kenya" className="hover:text-earth-700">Kenya</Link><span>/</span><Link to="/countries/kenya/experiences" className="hover:text-earth-700">Experiences</Link><span>/</span><span className="text-savannah-900">{experience.title}</span></div></div>
      <section className="border-b border-savannah-200 bg-savannah-950 text-white"><div className="mx-auto grid max-w-content gap-5 px-4 py-9 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:px-6 lg:px-8"><div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-gold-300">Kenya · {experience.category}</p><h1 className="mt-2 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">{experience.title}</h1><p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{experience.intro}</p></div><span className="hidden h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-gold-200 sm:flex"><Icon className="h-7 w-7" strokeWidth={1.4}/></span></div></section>
      <section className="mx-auto grid max-w-content gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_270px] lg:px-8">
        <div className="space-y-4">
          <article className="rounded-xl border border-savannah-200 bg-white p-4 sm:p-5"><h2 className="font-serif text-xl text-savannah-950">What to explore</h2><ul className="mt-3 grid gap-2 sm:grid-cols-2">{experience.focus.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-charcoal-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600"/>{item}</li>)}</ul></article>
          <article className="rounded-xl border border-savannah-200 bg-white p-4 sm:p-5"><h2 className="font-serif text-xl text-savannah-950">Plan with care</h2><ul className="mt-3 space-y-2">{experience.planning.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-charcoal-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-savannah-500"/>{item}</li>)}</ul></article>
          <div className="rounded-lg border border-gold-300/60 bg-gold-50 p-3 text-xs leading-relaxed text-charcoal-700">This is an editorial guide to an area of interest, not a confirmed activity, tour, operator, event inclusion or booking offer. Availability, prices, permits and access arrangements must be confirmed with the relevant provider or authority.</div>
        </div>
        <aside className="h-fit rounded-xl border border-savannah-200 bg-white p-4 lg:sticky lg:top-24"><p className="text-[10px] font-semibold uppercase tracking-[.15em] text-earth-600">Continue exploring</p><Link to={relatedHref} className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-savannah-900 px-3 py-3 text-xs font-semibold text-white hover:bg-savannah-800">{experience.relatedLabel}<ArrowRight className="h-4 w-4 shrink-0"/></Link><Link to="/countries/kenya/experiences" className="mt-3 block text-xs font-semibold text-savannah-800 hover:text-earth-700">All Kenya experiences</Link><Link to="/countries/kenya/travel" className="mt-2 block text-xs font-semibold text-savannah-800 hover:text-earth-700">Travel information</Link></aside>
      </section>
    </div>
  );
}

export function CultureFoodPage() {
  const exhibitors = useQuery({
    queryKey: ['public-cultural-exhibitors'],
    queryFn: async () => {
      const { data, error } = await supabase.from('cultural_exhibitors').select('id,exhibitor_name,cultural_category,description,county_id').eq('verification_status', 'verified').limit(30);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const categories = [
    { icon: Users, title: 'People & heritage', body: 'Community stories, living heritage, languages, craft traditions and intergenerational knowledge.' },
    { icon: Music2, title: 'Music & performance', body: 'Traditional and contemporary music, dance, theatre, fashion and creative expression.' },
    { icon: Sprout, title: 'Food & origins', body: 'Regional cuisines, local ingredients, food producers, markets and the stories behind Kenyan dishes.' },
    { icon: Globe2, title: 'Contemporary creativity', body: 'Design, visual arts, film, photography, literature and the new voices shaping Kenya’s creative economy.' },
  ];
  return (
    <div>
      <PageIntro eyebrow="Culture & Food" title="The people are the heart of the experience." lede="Kenya is not one story or one tradition. This platform celebrates the country’s many communities, cultural expressions, regional cuisines and contemporary creativity with respect and context." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="A living celebration of culture" text="AFRICA SPECTACLE intends to create space for communities and creators to present their work and tell their own stories. Participation will depend on confirmed arrangements and transparent terms." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <PillarCard key={category.title} {...category} />)}</div>
        <div className="mt-14"><SectionHeading eyebrow="Verified cultural profiles" title="Cultural contributors" text="Verification of a profile does not itself confirm a place in the event programme. Any exhibitor or performance participation will be announced separately after written confirmation." />{exhibitors.isLoading ? <div className="h-28 animate-pulse rounded-xl bg-savannah-100" /> : exhibitors.error ? <EmptyPublicState title="Exhibitor directory unavailable" text="The public directory could not be loaded. Please try again later." /> : exhibitors.data?.length ? <div className="grid gap-4 md:grid-cols-2">{exhibitors.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-earth-600">Verified profile · {item.cultural_category}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{item.exhibitor_name}</h3><p className="mt-2 text-sm text-charcoal-600">{item.description}</p></article>)}</div> : <EmptyPublicState title="Exhibitor applications are being prepared" text="No cultural exhibitors have completed public verification yet. We will publish participants only after they have confirmed their details and participation." />}</div>
      </section>
    </div>
  );
}

export function BusinessOpportunitiesPage() {
  const organisations = useQuery({
    queryKey: ['public-verified-organisations'],
    queryFn: async () => {
      const { data, error } = await supabase.from('organisations').select('id,legal_name,trading_name,organisation_type,county_id,town,website,description').eq('verification_status', 'verified').eq('public_listing', true).limit(30);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const areas = [
    { icon: Sprout, title: 'Agriculture & food systems', body: 'Producers, cooperatives, processors, cold chains, logistics, market access and value addition.' },
    { icon: Building2, title: 'Industry & manufacturing', body: 'Local production, industrial capability, technology, infrastructure and export development.' },
    { icon: Globe2, title: 'Trade & investment', body: 'A platform for credible commercial conversations, partnerships and responsible investment.' },
    { icon: Leaf, title: 'Conservation economy', body: 'Nature-positive enterprise, community stewardship and sustainable tourism value chains.' },
  ];
  return (
    <div>
      <PageIntro eyebrow="Business & Opportunities" title="The people and enterprises shaping Kenya’s future." lede="The Kenya chapter connects the Great Migration story with the people and enterprises working across agriculture, food systems, manufacturing, technology, logistics and tourism." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="Opportunity across the economy" text="This is an invitation to discover, connect and build. It is not a promise of investment returns, a government investment offer or an endorsement of any listed business." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{areas.map((area) => <PillarCard key={area.title} {...area} />)}</div>
        <div className="mt-14"><SectionHeading eyebrow="Verified public profiles" title="Organisations & enterprises" text="A verified public profile is not proof of an event booking, sponsorship, partnership or endorsement." />{organisations.isLoading ? <div className="h-28 animate-pulse rounded-xl bg-savannah-100" /> : organisations.error ? <EmptyPublicState title="Directory unavailable" text="Verified organisation records could not be loaded." /> : organisations.data?.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{organisations.data.map((org) => <article key={org.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><ShieldCheck className="h-4 w-4" />Verified organisation</div><h3 className="mt-3 font-serif text-lg text-savannah-950">{org.trading_name || org.legal_name}</h3><p className="mt-1 text-xs uppercase tracking-wider text-earth-600">{org.organisation_type}</p><p className="mt-3 text-sm text-charcoal-600">{org.description}</p>{org.website && <a href={org.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-savannah-700 hover:text-gold-700">Organisation website <ArrowRight className="ml-1 h-3 w-3" /></a>}</article>)}</div> : <EmptyPublicState title="Verified organisation directory" text="Only organisations whose identity and participation have been verified are displayed." />}</div>
      </section>
    </div>
  );
}

export function AttendPage() {
  return (
    <div className="bg-[#f7f6f2] text-[#202820]">
      <PageIntro eyebrow="AFRICA SPECTACLE · KENYA 2027" title="Be part of the Kenya Experience." lede="The inaugural national edition is an invitation to witness Kenya’s living planet, people, cultures, landscapes and future. This page explains the ways to take part; confirmed access and ticket terms will be published only after approval." />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-3 md:grid-cols-3" aria-label="The three-day experience">
          {[
            { date: 'Friday · 23 July 2027', title: 'THE INAUGURAL', text: 'The opening chapter introduces AFRICA SPECTACLE and its founding vision. Formal invitations and participation arrangements will be confirmed separately.' },
            { date: 'Saturday · 24 July 2027', title: 'THE KENYA MOMENT', text: 'The defining public-facing chapter brings Kenya’s natural and cultural worlds, creativity, enterprise and innovation into one shared national story.' },
            { date: 'Sunday · 25 July 2027', title: 'THE STORY CONTINUES', text: 'A continuation focused on relationships, selected engagements and the lasting work of connecting Kenya with the world.' },
          ].map(day => <article key={day.date} className="border border-[#dedbd2] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#98702c]">{day.date}</p>
            <h2 className="mt-2 font-serif text-xl">{day.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#626b61]">{day.text}</p>
          </article>)}
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="border border-[#dedbd2] bg-white p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Participation pathways</p>
            <h2 className="mt-2 font-serif text-2xl">There is more than one way to take part.</h2>
            <div className="mt-4 divide-y divide-[#eeeae1]">
              {[
                ['Visitors and families', 'Review attendance information. The request form will open after the intake service and staff review process are ready.'],
                ['Institutions and counties', 'Make an institutional enquiry about representation, collaboration or formal participation.'],
                ['Media and creative professionals', 'Use the media pathway for information about editorial access and accreditation.'],
                ['Businesses and partners', 'Enquire about enterprise participation, partnership and sponsorship opportunities.'],
              ].map(([title, text]) => <div key={title} className="py-3"><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-relaxed text-[#626b61]">{text}</p></div>)}
            </div>
            <Link to="/editions/kenya-2027/register" className="mt-5 inline-flex min-h-10 items-center gap-2 bg-[#172116] px-4 py-2 text-xs font-bold text-[#f0d58f]">Submit an attendance request <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="border border-[#dedbd2] bg-[#eee9dd] p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Before you make plans</p>
            <h2 className="mt-2 font-serif text-2xl">Clear information before commitment.</h2>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#555f54]">
              <li>Attendance requests are not tickets, confirmed reservations or guarantees of entry.</li>
              <li>Ticket categories, fees, capacities and conditions will be published only after formal approval.</li>
              <li>Event attendance does not include national park, reserve or conservancy entry permits.</li>
              <li>Accommodation, flights, ground transport, insurance and personal travel arrangements are separate.</li>
              <li>Wildlife sightings and river crossings cannot be guaranteed on fixed dates.</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold">
              <Link to="/editions/kenya-2027/tickets" className="text-[#76591f] underline underline-offset-4">Ticket information</Link>
              <Link to="/editions/kenya-2027/travel" className="text-[#76591f] underline underline-offset-4">Travel and stay</Link>
              <Link to="/editions/kenya-2027/calendar" className="text-[#76591f] underline underline-offset-4">Programme framework</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export function TicketsPage() {
  return (
    <div className="bg-[#101810]">
      <PageIntro eyebrow="THE KENYA EXPERIENCE · 23–25 JULY 2027" title="Tickets & participation." lede="Ticket categories and conditions are governed by the approved edition record. Only active categories published for the Kenya 2027 edition appear below; no unapproved price or availability is advertised." />
      <TicketPanel />
      <section className="mx-auto max-w-6xl px-4 py-7 text-[#f7f4ec] sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <article className="border border-white/15 p-4"><h2 className="font-serif text-lg">What event admission covers</h2><p className="mt-2 text-xs leading-relaxed text-white/65">The final ticket terms will state the specific event access, dates, conditions and inclusions for each approved category. Do not assume access to every venue or activity.</p></article>
          <article className="border border-white/15 p-4"><h2 className="font-serif text-lg">What is arranged separately</h2><p className="mt-2 text-xs leading-relaxed text-white/65">Flights, accommodation, ground transport, insurance and protected-area permits are separate unless an approved ticket description explicitly says otherwise.</p></article>
        </div>
        <Link to="/editions/kenya-2027/attend" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#e5c579] underline underline-offset-4">Attendance information <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </div>
  );
}

export function TravelStayPage() {
  const accommodation = useQuery({
    queryKey: ['approved-accommodation'],
    queryFn: async () => {
      const { data, error } = await supabase.from('accommodation_listings').select('id,property_name,accommodation_type,town,capacity,indicative_price,currency').eq('listing_status', 'approved').limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const transport = useQuery({
    queryKey: ['approved-transport'],
    queryFn: async () => {
      const { data, error } = await supabase.from('transport_listings').select('id,transport_type,service_area,passenger_capacity,indicative_price,currency').eq('listing_status', 'approved').limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  return (
    <div>
      <PageIntro eyebrow="Travel & Stay" title="Plan your journey to Kenya." lede="Use this page for event-related travel information and, as verified providers are approved, accommodation and transport listings. Event attendance and protected-area access are separate arrangements." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <StatusNote>Only listings approved for publication through this platform are shown. Platform listing approval is not a government licence, regulatory accreditation, guarantee of service or confirmation of an event contract. Independently check current operator credentials, licences, availability, prices and terms with the provider and relevant authorities. The absence of a listing does not mean that a service does not exist.</StatusNote>
        <section className="mt-10" aria-labelledby="visit-partners-heading">
          <div className="mb-6 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-earth-600">External visitor resources</p><h2 id="visit-partners-heading" className="mt-2 font-serif text-3xl text-savannah-950 sm:text-4xl">Plan every part of your journey.</h2><p className="mt-3 text-sm leading-relaxed text-charcoal-600">Use these external services to compare travel options and discover Kenya. Bookings, availability, prices and service terms are managed by each provider.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <a href="https://www.booking.com/" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-savannah-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36 bg-[linear-gradient(135deg,#18251a,#8c784e)] p-5 text-white"><BedDouble className="h-8 w-8 text-gold-300"/><p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-gold-200">Stay in Kenya</p></div><div className="p-5"><h3 className="font-serif text-xl text-savannah-950">Accommodation</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-charcoal-600">Compare hotels, lodges, camps and places to stay.</p><span className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-earth-700">Booking.com ↗</span></div></a>
            <a href="https://www.safaribookings.com/" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-savannah-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36 bg-[linear-gradient(135deg,#18251a,#7b6337)] p-5 text-white"><Leaf className="h-8 w-8 text-gold-300"/><p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-gold-200">Into the wild</p></div><div className="p-5"><h3 className="font-serif text-xl text-savannah-950">Safari experiences</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-charcoal-600">Explore safari operators, tours and wildlife journeys.</p><span className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-earth-700">SafariBookings ↗</span></div></a>
            <a href="https://www.google.com/travel/flights" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-savannah-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36 bg-[linear-gradient(135deg,#18251a,#586b73)] p-5 text-white"><Plane className="h-8 w-8 text-gold-300"/><p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-gold-200">Arrive well</p></div><div className="p-5"><h3 className="font-serif text-xl text-savannah-950">Flights to Kenya</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-charcoal-600">Search flight routes, schedules and fares.</p><span className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-earth-700">Google Flights ↗</span></div></a>
            <a href="https://magicalkenya.com/" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-savannah-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36 bg-[linear-gradient(135deg,#18251a,#a17a38)] p-5 text-white"><Globe2 className="h-8 w-8 text-gold-300"/><p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-gold-200">The destination</p></div><div className="p-5"><h3 className="font-serif text-xl text-savannah-950">Discover Kenya</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-charcoal-600">Official destination information, inspiration and travel ideas.</p><span className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-earth-700">Magical Kenya ↗</span></div></a>
          </div>
        </section>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div><SectionHeading eyebrow="Places to stay" title="Accommodation" text="Accommodation options appear here only after platform listing approval. Check each property's current registration, availability, prices and terms directly." />{accommodation.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : accommodation.error ? <EmptyPublicState title="Accommodation directory unavailable" text="Please revisit this section later." /> : accommodation.data?.length ? <div className="space-y-3">{accommodation.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><BedDouble className="h-4 w-4" />{item.accommodation_type}</div><h3 className="mt-2 font-serif text-lg text-savannah-950">{item.property_name}</h3><p className="mt-1 text-sm text-charcoal-600">{item.town || 'Kenya'}{item.capacity ? ` · Capacity ${item.capacity}` : ''}</p>{item.indicative_price != null && <p className="mt-2 text-xs text-charcoal-500">Indicative price: {item.currency} {item.indicative_price}</p>}</article>)}</div> : <EmptyPublicState title="Verified accommodation listings" text="No verified accommodation listings are currently available in this directory." />}</div>
          <div><SectionHeading eyebrow="Getting around" title="Transport & transfers" text="Transport listings are shown only after platform review. Confirm current operator licensing, insurance, service areas, capacity, availability and terms directly before travel." />{transport.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : transport.error ? <EmptyPublicState title="Transport directory unavailable" text="Please revisit this section later." /> : transport.data?.length ? <div className="space-y-3">{transport.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><CarFront className="h-4 w-4" />{item.transport_type}</div><p className="mt-2 text-sm text-charcoal-700">{item.service_area || 'Service area to be confirmed'}{item.passenger_capacity ? ` · Capacity ${item.passenger_capacity}` : ''}</p>{item.indicative_price != null && <p className="mt-2 text-xs text-charcoal-500">Indicative price: {item.currency} {item.indicative_price}</p>}</article>)}</div> : <EmptyPublicState title="Approved transport listings are being prepared" text="Only verified transport operators are displayed." />}</div>
        </div>
        <div className="mt-12 rounded-2xl bg-savannah-950 p-8 text-sand-50"><div className="flex items-start gap-4"><Plane className="mt-1 h-6 w-6 shrink-0 text-gold-300" /><div><h2 className="font-serif text-2xl">International visitor information</h2><p className="mt-3 text-sm leading-relaxed text-sand-100/75">Before travel, visitors should check current entry requirements, health guidance, insurance, local transport conditions and protected-area rules through the relevant official authorities and service providers.</p></div></div></div>
      </section>
    </div>
  );
}

export function MediaUpdatesPage() {
  const announcements = useQuery({
    queryKey: ['published-announcements'],
    queryFn: async () => {
      const { data, error } = await supabase.from('announcements').select('id,title,body,audience,publish_at').eq('publication_status', 'published').or('publish_at.is.null,publish_at.lte.' + new Date().toISOString()).or('expires_at.is.null,expires_at.gt.' + new Date().toISOString()).order('publish_at', { ascending: false }).limit(20);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const media = useQuery({
    queryKey: ['cleared-media-assets'],
    queryFn: async () => {
      const { data, error } = await supabase.from('media_assets').select('id,asset_type,title,description,storage_path').eq('publication_status', 'published').eq('rights_status', 'cleared').limit(24);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  return (
    <div>
      <PageIntro eyebrow="Media Centre" title="Official information and approved media." lede="Announcements, press information, photography and film will be published here when cleared for release, with source credits and usage terms." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2"><PillarCard icon={Newspaper} title="News & announcements" body="Official event information, programme releases, public notices and campaign updates." /><PillarCard icon={Camera} title="Photography & film" body="Approved media assets with captions, creator attribution, rights status and permitted usage." /></div>
        <section className="mt-8 grid gap-4 border border-savannah-200 bg-white p-5 sm:p-6 md:grid-cols-[1.15fr_.85fr]" aria-labelledby="live-broadcast-heading">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-earth-600">Live & broadcast · Kenya 2027</p><h2 id="live-broadcast-heading" className="mt-2 font-serif text-2xl text-savannah-950">A global programme is in development.</h2><p className="mt-3 text-sm leading-relaxed text-charcoal-600">The broadcast ambition includes a 30-minute global flagship programme and continuous live coverage during the event. This is a production concept under development, not a confirmed broadcast commitment. Partners, rights, production arrangements, technical readiness and the public schedule must be confirmed before a stream is announced.</p></div>
          <div className="flex flex-col justify-center border-t border-savannah-200 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-earth-600">Public stream status</p><p className="mt-2 font-serif text-xl text-savannah-950">Not yet scheduled</p><p className="mt-2 text-xs leading-relaxed text-charcoal-600">No live player or stream link is currently published. Confirmed viewing details will appear here after approval and testing.</p></div>
        </section>
        <section className="mt-12 rounded-2xl bg-savannah-950 p-7 text-sand-50 sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-gold-300">For journalists and storytellers</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl">Reliable information. Authentic African stories.</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-sand-100/85">This section is reserved for official announcements, approved campaign imagery, event information and editorial stories. Each published asset will include relevant creator credits and usage information.</p>
          <Link to="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-gold-300 pb-2 text-sm font-bold uppercase tracking-wider text-gold-200">Contact the media team <ArrowRight className="h-4 w-4" /></Link>
        </section>
        <div className="mt-14"><SectionHeading eyebrow="Official updates" title="Latest announcements" />{announcements.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : announcements.error ? <EmptyPublicState title="Announcements unavailable" text="The newsroom feed could not be loaded." /> : announcements.data?.length ? <div className="space-y-4">{announcements.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-6"><p className="text-xs uppercase tracking-wider text-earth-600">{item.audience}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-charcoal-600">{item.body}</p>{item.publish_at && <p className="mt-4 text-xs text-charcoal-400">{new Date(item.publish_at).toLocaleDateString()}</p>}</article>)}</div> : <EmptyPublicState title="Official announcements will appear here" text="There are no public announcements at this time. Draft notices are not visible to visitors." />}</div>
        <div className="mt-14"><SectionHeading eyebrow="Cleared media" title="Campaign media library" />{media.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : media.error ? <EmptyPublicState title="Media library unavailable" text="The media library could not be loaded." /> : media.data?.length ? <div className="grid gap-4 md:grid-cols-3">{media.data.map((asset) => <article key={asset.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-earth-600">{asset.asset_type}</p><h3 className="mt-2 font-serif text-lg text-savannah-950">{asset.title || 'Campaign asset'}</h3><p className="mt-2 text-sm text-charcoal-600">{asset.description}</p></article>)}</div> : <EmptyPublicState title="Media library is being prepared" text="No media assets have been cleared for public release yet. Images and video will be published only when their ownership, licences and usage permissions have been documented." />}</div>
      </section>
    </div>
  );
}

export function PartnersPage() {
  const organisations = useQuery({
    queryKey: ['verified-partner-organisations'],
    queryFn: async () => {
      const { data, error } = await supabase.from('organisations').select('id,legal_name,trading_name,organisation_type,website,description').eq('verification_status', 'verified').eq('public_listing', true).limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const partnershipPathways = [
    { icon: HeartHandshake, title: 'Institutional & public-interest partners', body: 'Collaboration on responsible tourism, conservation, community participation and national visibility.' },
    { icon: Building2, title: 'Corporate & commercial partners', body: 'Sponsorship, business showcases, hospitality, travel, technology and service partnerships.' },
    { icon: Sprout, title: 'County & community partners', body: 'Local participation, cultural representation, enterprise development and place-based experiences.' },
    { icon: Camera, title: 'Media & creative partners', body: 'Broadcast, storytelling, production, photography, journalism and creative collaboration.' },
  ];
  const sponsorOpportunities = useQuery({
    queryKey: ['published-active-sponsor-opportunities'],
    queryFn: async () => {
      const { data, error } = await supabase.from('sponsor_opportunities')
        .select('id,opportunity_name,sponsorship_tier,description,indicative_value,currency')
        .eq('active', true).limit(20);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  return (
    <div>
      <PageIntro eyebrow="Partners & Sponsors" title="Partnership begins with a clear purpose." lede="AFRICA SPECTACLE is an independent platform seeking purposeful collaboration across conservation, tourism, culture, enterprise, communities and media." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="Partnership pathways" text="Partnership conversations will be governed by clear scopes, written agreements, due diligence and transparent recognition. No organisation is presented as a sponsor or official partner until an agreement is confirmed and approved for publication. A verified organisation profile alone does not establish a partnership." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{partnershipPathways.map((item) => <PillarCard key={item.title} {...item} />)}</div>
        <section className="mt-12 overflow-hidden rounded-2xl border border-gold-300/40 bg-[#101810] p-7 text-sand-50 sm:p-9" aria-labelledby="official-destination-partners">
          <p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-gold-300">NATIONAL DESTINATION REFERENCES</p>
          <h2 id="official-destination-partners" className="mt-3 font-serif text-3xl">Kenya’s national destination resources.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sand-100/70">These links are provided as public destination references. AFRICA SPECTACLE does not claim endorsement, sponsorship or partnership by either organisation. Any formal partnership will be announced only after a written agreement and approval for publication.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <a href="https://www.ktb.go.ke/" target="_blank" rel="noopener noreferrer" className="group border border-white/15 bg-white/[.045] p-6 transition hover:border-gold-300/60"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold-300">National tourism institution</p><h3 className="mt-3 font-serif text-2xl">Kenya Tourism Board</h3><p className="mt-2 text-sm text-sand-100/70">Kenya’s national tourism marketing institution.</p><span className="mt-5 inline-flex text-xs font-bold uppercase tracking-wider text-gold-200">Visit KTB ↗</span></a>
            <a href="https://magicalkenya.com/" target="_blank" rel="noopener noreferrer" className="group border border-white/15 bg-white/[.045] p-6 transition hover:border-gold-300/60"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold-300">National destination brand</p><h3 className="mt-3 font-serif text-2xl">Magical Kenya</h3><p className="mt-2 text-sm text-sand-100/70">Kenya’s destination identity and visitor inspiration platform.</p><span className="mt-5 inline-flex text-xs font-bold uppercase tracking-wider text-gold-200">Discover Kenya ↗</span></a>
          </div>
        </section>
        <section className="mt-14 border border-savannah-200 bg-white p-6 sm:p-8" aria-labelledby="investment-opportunities-heading">
          <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-earth-600">Investment & sponsorship</p><h2 id="investment-opportunities-heading" className="mt-2 font-serif text-3xl text-savannah-950">A clear proposition before a commitment.</h2><p className="mt-3 text-sm leading-relaxed text-charcoal-600">AFRICA SPECTACLE welcomes conversations about sponsorship, strategic collaboration and responsible commercial participation. Any opportunity requires due diligence, a defined scope, written terms and approval.</p></div>
            <div>
              {sponsorOpportunities.isLoading ? <div className="h-20 animate-pulse bg-savannah-50" /> :
                sponsorOpportunities.error ? <EmptyPublicState title="Sponsorship information unavailable" text="The opportunity register could not be loaded. Please contact the partnerships team." /> :
                sponsorOpportunities.data?.length ? <div className="divide-y divide-savannah-100">{sponsorOpportunities.data.map(item => <article key={item.id} className="py-3 first:pt-0 last:pb-0"><p className="text-[10px] font-bold uppercase tracking-wider text-earth-600">{item.sponsorship_tier || 'Published opportunity'}</p><h3 className="mt-1 font-serif text-xl text-savannah-950">{item.opportunity_name}</h3><p className="mt-1 text-sm leading-relaxed text-charcoal-600">{item.description}</p>{item.indicative_value != null && <p className="mt-2 text-xs font-semibold text-savannah-800">Indicative value: {String(item.currency || '').trim()} {item.indicative_value}</p>}</article>)}</div> :
                <div className="border border-dashed border-savannah-300 bg-sand-50 p-5"><h3 className="font-serif text-xl text-savannah-950">No sponsorship packages are currently published.</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-600">Package names, financial terms, commercial rights and any investment structure will be published only after approval. Expressions of interest do not create an offer or guarantee of return.</p></div>
              }
              <p className="mt-4 text-[11px] leading-relaxed text-charcoal-500">This page is not an offer of securities, an investment fund or a promise of financial return. Any proposed financing or commercial arrangement is subject to separate legal, financial and institutional review.</p>
              <Link to="/participate" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-earth-700 underline">Submit a partnership or sponsorship enquiry <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
        <div className="mt-14">
          <SectionHeading eyebrow="Verified directory" title="Organisations with public profiles" text="This directory is not a list of confirmed event partners or sponsors. Organisations appear only after profile verification and public-listing approval; partnership status is announced separately after a signed agreement and publication approval." />
          {organisations.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : organisations.error ? <EmptyPublicState title="Partner directory unavailable" text="The public organisation directory could not be loaded." /> : organisations.data?.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{organisations.data.map((org) => <article key={org.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs text-savannah-700">Verified public profile · {org.organisation_type}</p><h3 className="mt-2 font-serif text-lg text-savannah-950">{org.trading_name || org.legal_name}</h3><p className="mt-2 text-sm text-charcoal-600">{org.description}</p>{org.website && <a href={org.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-savannah-700">Visit website <ArrowRight className="ml-1 h-3 w-3" /></a>}</article>)}</div> : <EmptyPublicState title="No partners have been confirmed for public display" text="This directory will show organisations only after verification and confirmation of their participation. No sponsor logos or endorsements are implied." />}
        </div>
        <div className="mt-14 rounded-2xl bg-savannah-950 p-8 text-sand-50 sm:p-10"><div className="flex items-start gap-4"><Handshake className="mt-1 h-7 w-7 shrink-0 text-gold-300" /><div><h2 className="font-serif text-2xl">Partner with the experience</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand-100/75">Organisations interested in contributing to AFRICA SPECTACLE can submit a partnership enquiry. Each proposal is assessed for alignment, capacity and mutual value.</p><Link to="/participate" className="mt-5 inline-flex items-center gap-2 border-b border-gold-300 pb-1 text-xs font-bold uppercase tracking-wider text-gold-200">Submit a partnership enquiry <ArrowRight className="h-3 w-3"/></Link></div></div></div>
      </section>
    </div>
  );
}


const PLANNER_INTERESTS = [
  { id: 'wildlife', label: 'Wildlife & migration' },
  { id: 'nature', label: 'Nature & landscapes' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'coast', label: 'Coast & heritage' },
  { id: 'culture', label: 'Culture & food' },
  { id: 'city', label: 'Cities & contemporary life' },
];

const PLANNER_STOPS: Record<string, { title: string; region: string; days: string; note: string }[]> = {
  wildlife: [
    { title: 'Maasai Mara', region: 'South-west Kenya', days: '3–4 days', note: 'Wildlife viewing with a licensed, conservation-minded operator. Migration activity and river crossings are not guaranteed.' },
    { title: 'Amboseli', region: 'Southern Kenya', days: '2–3 days', note: 'Explore the park’s wildlife and wetland landscapes.' },
  ],
  nature: [
    { title: 'Lake Nakuru & Rift Valley', region: 'Rift Valley', days: '2 days', note: 'Lakes, escarpments and highland scenery.' },
    { title: 'Mount Kenya region', region: 'Central Kenya', days: '2–4 days', note: 'Choose walks or mountain activities appropriate to your experience and conditions.' },
  ],
  adventure: [
    { title: 'Mount Kenya region', region: 'Central Kenya', days: '3–5 days', note: 'Use qualified guides and match the route to fitness, season and weather.' },
    { title: 'Hell’s Gate & Naivasha', region: 'Rift Valley', days: '1–2 days', note: 'Outdoor activities subject to park rules and local conditions.' },
  ],
  coast: [
    { title: 'Mombasa & the coast', region: 'Indian Ocean', days: '2–3 days', note: 'Swahili heritage, historic towns and coastal life.' },
    { title: 'Diani & the south coast', region: 'Kwale County', days: '2–4 days', note: 'Beach and marine experiences with responsible local providers.' },
  ],
  culture: [
    { title: 'Nairobi', region: 'Capital region', days: '1–2 days', note: 'Museums, food, creative spaces and contemporary Kenyan life.' },
    { title: 'Mombasa & the coast', region: 'Indian Ocean', days: '2–3 days', note: 'Explore Swahili architecture, history and regional cuisine.' },
  ],
  city: [
    { title: 'Nairobi', region: 'Capital region', days: '2 days', note: 'Explore the capital’s culture, enterprise, food and urban wildlife setting.' },
    { title: 'Kisumu', region: 'Lake Victoria', days: '1–2 days', note: 'Discover lakeside culture, food and the western Kenya region.' },
  ],
};

export function TravelPlannerPage() {
  const [days, setDays] = useState('7');
  const [pace, setPace] = useState('balanced');
  const [interests, setInterests] = useState<string[]>(['wildlife', 'culture']);
  const [start, setStart] = useState('Nairobi');
  const [generated, setGenerated] = useState(false);

  const recommendations = useMemo(() => {
    const selected = interests.flatMap(key => PLANNER_STOPS[key] || []);
    const unique = selected.filter((stop, index) => selected.findIndex(item => item.title === stop.title) === index);
    return unique.slice(0, Math.max(2, Math.min(5, Math.ceil(Number(days) / 2))));
  }, [interests, days]);

  const toggleInterest = (id: string) => {
    setInterests(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
    setGenerated(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#202820]">
      <section className="border-b border-[#dedbd2] bg-[#101813] text-[#f7f4ec]">
        <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#d2ad61]">Kenya · Travel planning</p>
          <h1 className="mt-2 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">Build a journey through Kenya.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">Shape an initial route around your time, interests and preferred pace. This planner provides editorial guidance—not live availability, prices or confirmed bookings.</p>
        </div>
      </section>
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-7 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:px-8">
        <section className="h-fit border border-[#e2dfd6] bg-white p-4">
          <h2 className="font-serif text-xl">Your journey</h2>
          <label className="mt-4 block text-xs font-semibold text-[#586158]">Trip length</label>
          <select value={days} onChange={event => { setDays(event.target.value); setGenerated(false); }} className="mt-1 h-10 w-full border border-[#d9d8d1] bg-white px-3 text-sm">
            <option value="3">3 days</option><option value="5">5 days</option><option value="7">7 days</option><option value="10">10 days</option><option value="14">14 days</option>
          </select>
          <label className="mt-4 block text-xs font-semibold text-[#586158]">Starting point</label>
          <select value={start} onChange={event => setStart(event.target.value)} className="mt-1 h-10 w-full border border-[#d9d8d1] bg-white px-3 text-sm">
            <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option><option>Coming from outside Kenya</option>
          </select>
          <label className="mt-4 block text-xs font-semibold text-[#586158]">Travel pace</label>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {[['relaxed','Relaxed'],['balanced','Balanced'],['active','Active']].map(([value,label]) => <button key={value} type="button" onClick={() => { setPace(value); setGenerated(false); }} className={`border px-2 py-2 text-xs ${pace === value ? 'border-[#b58b3b] bg-[#f6f0e3] text-[#5c461d]' : 'border-[#e2dfd6] bg-white text-[#646b63]'}`}>{label}</button>)}
          </div>
          <fieldset className="mt-5">
            <legend className="text-xs font-semibold text-[#586158]">What interests you?</legend>
            <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-3">
              {PLANNER_INTERESTS.map(item => <label key={item.id} className="flex items-start gap-2 text-xs leading-snug text-[#414a41]"><input type="checkbox" checked={interests.includes(item.id)} onChange={() => toggleInterest(item.id)} className="mt-0.5 accent-[#a77d31]" />{item.label}</label>)}
            </div>
          </fieldset>
          <button type="button" disabled={!interests.length} onClick={() => setGenerated(true)} className="mt-6 w-full bg-[#c7a354] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#172016] disabled:cursor-not-allowed disabled:opacity-40">Build my route <ArrowRight className="ml-2 inline h-4 w-4" /></button>
        </section>
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] pb-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Your Kenya route</p><h2 className="mt-1 font-serif text-2xl">A starting itinerary</h2></div>
            <span className="text-xs text-[#72786f]">{days} days · {pace} pace</span>
          </div>
          {!generated ? <div className="mt-4 border border-dashed border-[#d8d4c9] bg-white p-6"><h3 className="font-serif text-lg">Start with your travel priorities</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6c736a]">Choose your interests and trip length, then build a suggested route. You can adjust the selections at any time.</p></div> : <div className="mt-4 space-y-3" aria-live="polite">
            <p className="text-sm text-[#626a60]">Suggested starting point: <strong>{start}</strong>. Allow time for transfers; distances and journey times vary by route, season and transport.</p>
            {recommendations.map((stop, index) => <article key={stop.title} className="grid gap-3 border border-[#e2dfd6] bg-white p-4 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-start">
              <span className="flex h-9 w-9 items-center justify-center bg-[#f3eddf] font-serif text-lg text-[#8b6828]">{String(index + 1).padStart(2,'0')}</span>
              <div><h3 className="font-serif text-xl">{stop.title}</h3><p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#8a7957]">{stop.region} · Suggested stay {stop.days}</p><p className="mt-2 text-sm leading-relaxed text-[#697066]">{stop.note}</p></div>
              <Link to="/countries/kenya/places" className="text-xs font-semibold text-[#76591f] underline">Explore places</Link>
            </article>)}
            <div className="border border-[#d9cfb7] bg-[#f5f0e5] p-4 text-xs leading-relaxed text-[#5d5a50]">This is an indicative route, not a day-by-day booking itinerary. Confirm park access, permits, transport, accommodation, seasonal conditions and operator credentials directly. Do not assume wildlife sightings or migration river crossings on fixed dates.</div>
          </div>}
          <div className="mt-5 flex flex-wrap gap-3 border-t border-[#dedbd2] pt-4">
            <Link to="/countries/kenya/places" className="text-xs font-semibold text-[#76591f] underline">Browse destinations</Link>
            <Link to="/countries/kenya/experiences" className="text-xs font-semibold text-[#76591f] underline">Explore experiences</Link>
            <Link to="/editions/kenya-2027/travel" className="text-xs font-semibold text-[#76591f] underline">Travel for Kenya 2027</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
