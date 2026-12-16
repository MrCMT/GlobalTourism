import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, BookOpen, Globe2, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase/client';
import { useAfricanCountries } from '../hooks/useAfricanCountries';

type CountryStory = {
  country_code: string;
  title: string;
  introduction: string;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};
type CountryProfileSummary = {
  country_code: string;
  title: string | null;
  introduction: string | null;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};
type HostCycle = {
  country_code: string;
  country_name: string;
  cycle_year: number;
  edition_number: number;
  status: string;
  summary: string | null;
};

const HOST_STATUS: Record<string, string> = {
  inaugural: 'Founding edition',
  proposed: 'Proposed host concept',
  in_engagement: 'Institutional engagement',
  confirmed: 'Confirmed host',
  preparing: 'In preparation',
  live: 'Live edition',
  completed: 'Completed edition',
  deferred: 'Deferred',
};

export function CountriesPage() {
  const countriesQuery = useAfricanCountries();
  const profiles = useQuery({
    queryKey: ['countries-published-profiles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_profiles')
        .select('country_code,title,introduction,hero_image_url,hero_image_alt')
        .eq('publication_status', 'published');
      if (error) throw error;
      return (data ?? []) as CountryProfileSummary[];
    },
  });
  const stories = useQuery({
    queryKey: ['countries-public-story-collections'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_collections')
        .select('country_code,title,introduction,hero_image_url,hero_image_alt')
        .eq('is_published', true).eq('status', 'published').order('display_order');
      if (error) throw error;
      return (data ?? []) as CountryStory[];
    },
  });
  const hostCycles = useQuery({
    queryKey: ['countries-public-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('africa_spectacle_host_cycles')
        .select('country_code,country_name,cycle_year,edition_number,status,summary')
        .eq('is_public', true).order('cycle_year').order('edition_number');
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
  });

  const countries = countriesQuery.data ?? [];
  const regions = useMemo(() => [...new Set(countries.map(country => country.region_name))], [countries]);
  const [activeRegion, setActiveRegion] = useState('All regions');
  const [selectedCountry, setSelectedCountry] = useState<{ name: string; code: string; region: string; introduction: string; state: string; slug: string } | null>(null);
  const profileByCode = useMemo(() => new Map((profiles.data ?? []).map(item => [item.country_code.trim(), item])), [profiles.data]);
  const storyByCode = useMemo(() => new Map((stories.data ?? []).map(item => [item.country_code.trim(), item])), [stories.data]);
  const cyclesByCode = useMemo(() => new Map((hostCycles.data ?? []).map(item => [item.country_code.trim(), item])), [hostCycles.data]);

  return <main className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate overflow-hidden bg-[#101810] px-5 pb-16 pt-24 text-white sm:px-10 lg:pb-24 lg:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(205,164,75,.22),transparent_35%)]" />
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">AFRICA SPECTACLE · The countries</p>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.04] sm:text-7xl">Every country has a world to share.</h1>
        <p className="mt-7 max-w-3xl text-base leading-[1.9] text-white/75 sm:text-lg">Africa is not one story. It is a continent of distinct nations, communities, landscapes, histories, cultures, knowledge, industries and possibilities. This country index is the gateway to a growing collection of researched national stories.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="border border-white/20 px-4 py-3 text-xs font-semibold">{countriesQuery.isLoading ? 'Loading country index…' : `${countries.length}-country working index`}</span>
          <Link to="/participate" className="inline-flex items-center gap-2 bg-[#e5c579] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#172016]">Contribute a country story <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-white/50">The index is a navigation framework, not a claim that every national profile is complete. Country collections are published only after source review, editorial approval and media-rights checks.</p>
      </div>
    </section>
    <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
      <div className="grid gap-4 border-b border-[#d8cdb6] pb-8 sm:grid-cols-3">
        <div><Globe2 className="h-6 w-6 text-[#98702c]" /><h2 className="mt-3 font-serif text-2xl">National identity</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">History, languages, people, communities and the institutions that shape each country.</p></div>
        <div><BookOpen className="h-6 w-6 text-[#98702c]" /><h2 className="mt-3 font-serif text-2xl">The full country story</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">Nature, culture, cities, destinations, education, enterprise, industry, innovation and achievement.</p></div>
        <div><ShieldCheck className="h-6 w-6 text-[#98702c]" /><h2 className="mt-3 font-serif text-2xl">Evidence before publication</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">Facts, opportunities, partner claims and visitor information are sourced, dated and reviewed before publication.</p></div>
      </div>
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter countries by region">{['All regions', ...regions].map(region => <button key={region} type="button" onClick={() => setActiveRegion(region)} aria-pressed={activeRegion === region} className={activeRegion === region ? 'border border-[#172116] bg-[#172116] px-4 py-2.5 text-xs font-bold text-white' : 'border border-[#d8cdb6] bg-white px-4 py-2.5 text-xs font-bold text-[#4d5147]'}>{region}</button>)}</div>
      {countriesQuery.isLoading ? <p className="mt-8 border border-[#d8cdb6] bg-white p-5 text-sm text-[#625b4b]">Loading the national index…</p> : null}
      {countriesQuery.isError || profiles.isError || stories.isError || hostCycles.isError ? <p role="alert" className="mt-8 border border-[#d8cdb6] bg-white p-5 text-sm text-[#625b4b]">Country information is temporarily unavailable. Please try again later.</p> : null}
      {!countriesQuery.isLoading && !countriesQuery.isError && regions.filter(region => activeRegion === 'All regions' || region === activeRegion).map(region => {
        const regionalCountries = countries.filter(country => country.region_name === region);
        return <section key={region} className="mt-12" aria-labelledby={region.replace(/ /g, '-')}>
          <div className="flex items-end justify-between gap-4 border-b border-[#d8cdb6] pb-4">
            <div><p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#9a7129]">Regional lens</p><h2 id={region.replace(/ /g, '-')} className="mt-2 font-serif text-3xl">{region}</h2></div>
            <span className="text-xs text-[#777366]">{regionalCountries.length} countries</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {regionalCountries.map(country => {
              const profile = profileByCode.get(country.code);
              const story = storyByCode.get(country.code);
              const cycle = cyclesByCode.get(country.code);
              const state = profile ? 'Published country profile' : story ? 'Published country collection' : cycle ? (HOST_STATUS[cycle.status] ?? 'Host status to be verified') : 'Country story in development';
              const introduction = profile?.introduction ?? story?.introduction ?? cycle?.summary ?? 'The national collection is being developed through research, local perspectives, source verification and editorial review.';
              const heroImage = profile?.hero_image_url ?? story?.hero_image_url;
              const heroAlt = profile?.hero_image_alt ?? story?.hero_image_alt ?? country.name;
              return <article key={country.code} className="border border-[#d9cfb9] bg-white p-5">
                <div className="flex items-start justify-between gap-3"><div><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#9a7129]">{country.code} · {region}</p><h3 className="mt-2 font-serif text-2xl">{country.name}</h3></div><span className="border border-[#ded4c0] px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-[#776c57]">{profile ? 'Profile published' : story ? 'Collection published' : cycle ? cycle.status.replace(/_/g, ' ') : 'In development'}</span></div>
                <p className="mt-3 text-xs leading-relaxed text-[#68675c]">{introduction}</p>
                {heroImage && <img src={heroImage} alt={heroAlt} loading="lazy" className="mt-4 aspect-[16/9] w-full object-cover" />}
                <p className="mt-4 border-t border-[#eee6d8] pt-3 text-[9px] font-bold uppercase tracking-wider text-[#8b7650]">{state}</p>
                <button type="button" onClick={() => setSelectedCountry({ name: country.name, code: country.code, region, introduction, state, slug: country.slug })} className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#76571f] underline">Quick country view <ArrowUpRight className="h-3.5 w-3.5" /></button>
              </article>;
            })}
          </div>
        </section>;
      })}
      <div className="mt-16 border border-[#cbb98f] bg-[#eee5d2] p-7 sm:p-10">
        <p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">One institution · One growing African record</p>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl sm:text-4xl">A country story is more than a destination list.</h2>
        <p className="mt-4 max-w-3xl text-sm leading-[1.9] text-[#5e5a4e]">Each national collection is designed to connect people and civilisations, the living planet, heritage and contemporary culture, destinations and visitor experiences, education and human excellence, industries and enterprise, institutions and public capabilities, and opportunities. The country pages will grow as evidence, contributors and rights-cleared stories are approved.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link to="/africa-spectacle" className="border border-[#8d6b2a] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#705321]">The institution <ArrowUpRight className="inline h-4 w-4" /></Link><Link to="/partners" className="bg-[#172116] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">Partner with the programme</Link></div>
      </div>
    </section>
    {selectedCountry && <div className="fixed inset-0 z-[90]">
      <button type="button" aria-label="Close country details" onClick={() => setSelectedCountry(null)} className="absolute inset-0 bg-black/65" />
      <aside role="dialog" aria-modal="true" aria-labelledby="country-drawer-title" className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col border-l border-[#c99d42]/30 bg-[#f6f0e4] text-[#1c241b] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#d8cdb6] px-6 py-5"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Discover Africa · Country profile</p><button type="button" onClick={() => setSelectedCountry(null)} aria-label="Close" className="rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button></div>
        <div className="flex-1 overflow-y-auto px-6 py-8"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#98702c]">{selectedCountry.code} · {selectedCountry.region}</p><h2 id="country-drawer-title" className="mt-3 font-serif text-4xl">{selectedCountry.name}</h2><p className="mt-5 text-sm leading-relaxed text-[#625e52]">{selectedCountry.introduction}</p><p className="mt-7 border-t border-[#d8cdb6] pt-4 text-[10px] font-bold uppercase tracking-[.14em] text-[#8b7650]">{selectedCountry.state}</p><p className="mt-4 text-xs leading-relaxed text-[#777366]">Country profiles are developed and published as verified national information becomes available. A country appearing in the index does not imply that its full profile is complete.</p></div>
        <div className="border-t border-[#d8cdb6] p-5"><Link to={'/countries/' + selectedCountry.slug} onClick={() => setSelectedCountry(null)} className="flex min-h-12 items-center justify-center gap-2 bg-[#c99d42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b14]">Open full country profile <ArrowUpRight className="h-4 w-4" /></Link></div>
      </aside>
    </div>}

    {selectedCountry && <div className="fixed inset-0 z-[90]">
      <button type="button" aria-label="Close country details" onClick={() => setSelectedCountry(null)} className="absolute inset-0 bg-black/65" />
      <aside role="dialog" aria-modal="true" aria-labelledby="country-drawer-title" className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col border-l border-[#c99d42]/30 bg-[#f6f0e4] text-[#1c241b] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#d8cdb6] px-6 py-5"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Discover Africa · Country profile</p><button type="button" onClick={() => setSelectedCountry(null)} aria-label="Close" className="rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button></div>
        <div className="flex-1 overflow-y-auto px-6 py-8"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#98702c]">{selectedCountry.code} · {selectedCountry.region}</p><h2 id="country-drawer-title" className="mt-3 font-serif text-4xl">{selectedCountry.name}</h2><p className="mt-5 text-sm leading-relaxed text-[#625e52]">{selectedCountry.introduction}</p><p className="mt-7 border-t border-[#d8cdb6] pt-4 text-[10px] font-bold uppercase tracking-[.14em] text-[#8b7650]">{selectedCountry.state}</p><p className="mt-4 text-xs leading-relaxed text-[#777366]">Country profiles are developed and published as verified national information becomes available. A country appearing in the index does not imply that its full profile is complete.</p></div>
        <div className="border-t border-[#d8cdb6] p-5"><Link to={'/countries/' + selectedCountry.slug} onClick={() => setSelectedCountry(null)} className="flex min-h-12 items-center justify-center gap-2 bg-[#c99d42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b14]">Open full country profile <ArrowUpRight className="h-4 w-4" /></Link></div>
      </aside>
    </div>}
  </main>;
}
