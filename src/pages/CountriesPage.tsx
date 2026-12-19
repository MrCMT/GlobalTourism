import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Check, ChevronDown, Globe2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase/client';
import { useAfricanCountries } from '../hooks/useAfricanCountries';

type CountryStory = { country_code: string; introduction: string; hero_image_url: string | null; hero_image_alt: string | null };
type CountryProfileSummary = { country_code: string; title?: string | null; tagline?: string | null; introduction: string | null; hero_image_url: string | null; hero_image_alt: string | null };
type HostCycle = { country_code: string; cycle_year: number; edition_number: number; status: string; summary: string | null };
type ContentFilter = 'all' | 'published' | 'stories' | 'host';

const REGION_ORDER = ['Northern Africa', 'Western Africa', 'Central Africa', 'Eastern Africa', 'Southern Africa'];
const HOST_STATUS: Record<string, string> = {
  inaugural: 'Founding edition', proposed: 'Proposed host concept', in_engagement: 'Institutional engagement',
  confirmed: 'Confirmed host', preparing: 'In preparation', live: 'Live edition',
  completed: 'Completed edition', deferred: 'Deferred',
};

export function CountriesPage() {
  const countriesQuery = useAfricanCountries();
  const profiles = useQuery({
    queryKey: ['countries-published-profiles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_profiles')
        .select('country_code,title,tagline,introduction,hero_image_url,hero_image_alt')
        .eq('publication_status', 'published');
      if (error) throw error;
      return (data ?? []) as CountryProfileSummary[];
    },
  });
  const stories = useQuery({
    queryKey: ['countries-public-story-collections'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_collections')
        .select('country_code,introduction,hero_image_url,hero_image_alt')
        .eq('is_published', true).eq('status', 'published').order('display_order');
      if (error) throw error;
      return (data ?? []) as CountryStory[];
    },
  });
  const hostCycles = useQuery({
    queryKey: ['countries-public-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('africa_spectacle_host_cycles')
        .select('country_code,cycle_year,edition_number,status,summary')
        .eq('is_public', true).order('cycle_year').order('edition_number');
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
  });

  const countries = useMemo(() => countriesQuery.data ?? [], [countriesQuery.data]);
  const regions = useMemo(() => {
    const available = new Set(countries.map(country => country.region_name));
    return REGION_ORDER.filter(region => available.has(region));
  }, [countries]);
  const [activeRegion, setActiveRegion] = useState('All Africa');
  const [searchTerm, setSearchTerm] = useState('');
  const [contentFilter, setContentFilter] = useState<ContentFilter>('all');
  const [selectedCode, setSelectedCode] = useState('KE');

  const profileByCode = useMemo(() => new Map((profiles.data ?? []).map(item => [item.country_code.trim(), item])), [profiles.data]);
  const storyByCode = useMemo(() => new Map((stories.data ?? []).map(item => [item.country_code.trim(), item])), [stories.data]);
  const cyclesByCode = useMemo(() => new Map((hostCycles.data ?? []).map(item => [item.country_code.trim(), item])), [hostCycles.data]);

  const filteredCountries = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    return countries.filter(country => {
      const hasProfile = profileByCode.has(country.code);
      const hasStory = storyByCode.has(country.code);
      const hasHostCycle = cyclesByCode.has(country.code);
      const matchesRegion = activeRegion === 'All Africa' || country.region_name === activeRegion;
      const matchesSearch = !query || country.name.toLocaleLowerCase().includes(query)
        || country.code.toLocaleLowerCase().includes(query) || country.region_name.toLocaleLowerCase().includes(query);
      const matchesContent = contentFilter === 'all'
        || (contentFilter === 'published' && hasProfile)
        || (contentFilter === 'stories' && hasStory)
        || (contentFilter === 'host' && hasHostCycle);
      return matchesRegion && matchesSearch && matchesContent;
    });
  }, [countries, activeRegion, searchTerm, contentFilter, profileByCode, storyByCode, cyclesByCode]);

  const isRegionOverview = activeRegion === 'All Africa' && !searchTerm.trim() && contentFilter === 'all';
  const selectedCountry = isRegionOverview ? null : (filteredCountries.find(country => country.code === selectedCode) ?? filteredCountries[0] ?? countries.find(country => country.code === selectedCode) ?? countries[0] ?? null);
  const selectedProfile = selectedCountry ? profileByCode.get(selectedCountry.code) : undefined;
  const selectedStory = selectedCountry ? storyByCode.get(selectedCountry.code) : undefined;
  const selectedCycle = selectedCountry ? cyclesByCode.get(selectedCountry.code) : undefined;
  const selectedImage = selectedProfile?.hero_image_url ?? selectedStory?.hero_image_url ?? null;
  const selectedIntro = selectedProfile?.introduction ?? selectedStory?.introduction ?? null;
  const selectedTitle = selectedProfile?.title || selectedCountry?.name;
  const activeRegionCount = activeRegion === 'All Africa' ? countries.length
    : countries.filter(country => country.region_name === activeRegion).length;

  const clearFilters = () => {
    setSearchTerm('');
    setActiveRegion('All Africa');
    setContentFilter('all');
  };

  return (
    <main data-route="/countries" className="min-h-[calc(100vh-120px)] bg-[#f7f6f2] text-[#171d18]">
      <section className="mx-auto max-w-[1600px] px-4 pb-5 pt-5 sm:px-6 lg:px-8 lg:pt-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[#dcd9d0] pb-4">
          <div>
            <h1 className="font-serif text-[27px] leading-tight tracking-[-.025em] text-[#172119] sm:text-[32px]">Africa, in all its national stories.</h1>
            <p className="mt-1 text-[12px] text-[#687168]">Explore the continent through its countries, regions, people and places.</p>
          </div>
          <div className="flex items-center gap-2 pb-0.5 text-[10px] font-semibold uppercase tracking-[.12em] text-[#76613a]">
            <Globe2 className="h-3.5 w-3.5" /><span>One continent · {countriesQuery.isLoading ? '—' : countries.length} country records</span>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 lg:grid-cols-[minmax(240px,1fr)_minmax(0,auto)] lg:items-center">
          <label className="relative block">
            <span className="sr-only">Search all countries</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#858b81]" />
            <input type="search" value={searchTerm} onChange={event => setSearchTerm(event.target.value)}
              placeholder="Find a country, country code or region"
              className="h-10 w-full rounded-md border border-[#d9d8d0] bg-white pl-9 pr-9 text-[13px] text-[#202820] placeholder:text-[#858980] outline-none transition focus:border-[#b18b43] focus:ring-2 focus:ring-[#c49a45]/15" />
            {searchTerm && <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#737a72] hover:bg-[#f0efe9]"><X className="h-4 w-4" /></button>}
          </label>
          <div className="flex items-center gap-2">
            <label className="relative min-w-0 flex-1 lg:w-[190px] lg:flex-none">
              <span className="sr-only">Filter by content</span>
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777d75]" />
              <select value={contentFilter} onChange={event => setContentFilter(event.target.value as ContentFilter)} className="h-10 w-full appearance-none rounded-md border border-[#d9d8d0] bg-white pl-9 pr-8 text-[11px] font-medium text-[#414a42] outline-none focus:border-[#b18b43]">
                <option value="all">All country records</option><option value="published">Published profiles</option>
                <option value="stories">Published stories</option><option value="host">Host-cycle countries</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777d75]" />
            </label>
            <button type="button" onClick={clearFilters} className="h-10 shrink-0 rounded-md border border-[#d9d8d0] bg-white px-3 text-[11px] font-semibold text-[#66542f] transition hover:border-[#b18b43]">Reset</button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1" aria-label="Filter countries by region">
          <button type="button" onClick={() => setActiveRegion('All Africa')} aria-pressed={activeRegion === 'All Africa'}
            className={activeRegion === 'All Africa' ? 'shrink-0 rounded-full border border-[#1c2a20] bg-[#1c2a20] px-3.5 py-2 text-[10px] font-semibold text-white' : 'shrink-0 rounded-full border border-[#d8d6cd] bg-white px-3.5 py-2 text-[10px] font-medium text-[#596259] hover:border-[#b18b43]'}>All Africa <span className="ml-1 opacity-65">{countries.length || ''}</span></button>
          {regions.map(region => {
            const count = countries.filter(country => country.region_name === region).length;
            return <button key={region} type="button" onClick={() => setActiveRegion(region)} aria-pressed={activeRegion === region}
              className={activeRegion === region ? 'shrink-0 rounded-full border border-[#1c2a20] bg-[#1c2a20] px-3.5 py-2 text-[10px] font-semibold text-white' : 'shrink-0 rounded-full border border-[#d8d6cd] bg-white px-3.5 py-2 text-[10px] font-medium text-[#596259] hover:border-[#b18b43]'}>{region.replace(' Africa', '')} <span className="ml-1 opacity-65">{count}</span></button>;
          })}
          <span className="ml-auto hidden shrink-0 pr-1 text-[10px] tabular-nums text-[#81877e] sm:block">{filteredCountries.length} shown</span>
        </div>

        <div className="mt-3 grid items-start gap-3 xl:grid-cols-[minmax(0,1.28fr)_minmax(330px,.72fr)]">
          <section className="min-w-0 overflow-hidden rounded-lg border border-[#dfddd5] bg-white" aria-label="Country collection">
            <div className="flex items-center justify-between border-b border-[#e9e7e0] px-3.5 py-3 sm:px-4">
              <div className="flex items-center gap-2.5"><h2 className="font-serif text-[19px] leading-none text-[#202820]">{activeRegion === 'All Africa' ? (searchTerm.trim() || contentFilter !== 'all' ? 'Matching countries' : 'Explore by region') : activeRegion}</h2><span className="rounded-full border border-[#e4e1d8] bg-[#f8f7f3] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[#6d756b]">{activeRegion === 'All Africa' && !searchTerm.trim() && contentFilter === 'all' ? regions.length : filteredCountries.length}</span></div>
              <span className="text-[9px] font-semibold uppercase tracking-[.14em] text-[#8a8d83]">{activeRegion === 'All Africa' && !searchTerm.trim() && contentFilter === 'all' ? 'Choose a region' : 'Select a country'}</span>
            </div>
            {countriesQuery.isLoading && <div className="p-8 text-center text-xs text-[#777d75]">Loading the country collection…</div>}
            {countriesQuery.isError && <div role="alert" className="p-6 text-sm text-[#6a6255]">The country index could not be loaded. Please try again shortly.</div>}
            {!countriesQuery.isLoading && !countriesQuery.isError && activeRegion === 'All Africa' && !searchTerm.trim() && contentFilter === 'all' && (
              <div className="grid gap-2 p-2.5 sm:grid-cols-2 sm:gap-2.5 sm:p-3 lg:grid-cols-3">
                {regions.map(region => {
                  const regionalCountries = countries.filter(country => country.region_name === region);
                  return <button key={region} type="button" onClick={() => setActiveRegion(region)}
                    className="group flex min-h-[112px] flex-col justify-between rounded-md border border-[#e8e5dc] bg-[#fbfaf7] p-3 text-left transition hover:border-[#b99551] hover:bg-[#f7f3e9]">
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="font-serif text-[17px] leading-tight text-[#253027]">{region}</span>
                      <span className="rounded-full border border-[#e2ded3] bg-white px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[#697267]">{regionalCountries.length}</span>
                    </span>
                    <span className="mt-3 line-clamp-2 text-[10px] leading-relaxed text-[#858980]">{regionalCountries.slice(0, 4).map(country => country.name).join(' · ')}{regionalCountries.length > 4 ? ' · …' : ''}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[.1em] text-[#806333] group-hover:text-[#493718]">Explore region <ArrowUpRight className="h-3 w-3" /></span>
                  </button>;
                })}
              </div>
            )}
            {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length > 0 && (activeRegion !== 'All Africa' || searchTerm.trim() || contentFilter !== 'all') && (
              <div className="grid grid-cols-2 gap-1.5 p-2.5 sm:grid-cols-3 sm:gap-2 sm:p-3">
                {filteredCountries.map(country => {
                  const isSelected = selectedCountry?.code === country.code;
                  const hasProfile = profileByCode.has(country.code);
                  const hasStory = storyByCode.has(country.code);
                  return <button key={country.code} type="button" onClick={() => setSelectedCode(country.code)} aria-pressed={isSelected}
                    className={isSelected ? 'group flex min-h-[54px] min-w-0 items-center gap-2 rounded-md border border-[#b99551] bg-[#f8f4e9] px-2.5 py-2 text-left shadow-[inset_0_0_0_1px_rgba(185,149,81,.12)]' : 'group flex min-h-[54px] min-w-0 items-center gap-2 rounded-md border border-[#eeece6] bg-white px-2.5 py-2 text-left transition hover:border-[#c9b47e] hover:bg-[#fbfaf6]'}>
                    <span className={isSelected ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#1d2b21] font-serif text-[10px] font-semibold tracking-wide text-[#e5c77f]' : 'flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#f0efe9] font-serif text-[10px] font-semibold tracking-wide text-[#687268] group-hover:bg-[#e9e5d9]'}>{country.code}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[12px] font-semibold leading-tight text-[#273128]">{country.name}</span><span className="mt-1 block truncate text-[9px] leading-none text-[#8b9087]">{country.region_name}</span></span>
                    {isSelected ? <Check className="h-3.5 w-3.5 shrink-0 text-[#94702f]" /> : (hasProfile || hasStory) ? <span title="Published country content" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9b8655]" /> : null}
                  </button>;
                })}
              </div>
            )}
            {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length === 0 && <div className="px-5 py-12 text-center"><Search className="mx-auto h-5 w-5 text-[#92978f]" /><h3 className="mt-2 font-serif text-lg text-[#202820]">No countries match those filters.</h3><button type="button" onClick={clearFilters} className="mt-2 text-[11px] font-semibold text-[#72551f] underline underline-offset-4">Clear filters</button></div>}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eeece6] bg-[#fbfaf7] px-3.5 py-2.5 text-[9px] text-[#858980] sm:px-4"><span>{activeRegion === 'All Africa' && !searchTerm.trim() && contentFilter === 'all' ? 'Choose a region to browse its countries. Search and content filters remain available above.' : 'Country selection opens the national story alongside the collection.'}</span><span className="font-medium tabular-nums">{activeRegionCount} in {activeRegion === 'All Africa' ? 'Africa' : activeRegion}</span></div>
          </section>

          <aside className="min-w-0 overflow-hidden rounded-lg border border-[#cfc6b0] bg-[#17231a] text-[#f7f4eb] xl:sticky xl:top-24" aria-label="Selected country information" aria-live="polite">
            {selectedCountry ? <>
              <div className="relative aspect-[16/8.5] overflow-hidden bg-[#29372c]">
                {selectedImage ? <img src={selectedImage} alt={selectedProfile?.hero_image_alt ?? selectedStory?.hero_image_alt ?? selectedCountry.name} className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(211,177,105,.28),transparent_42%),linear-gradient(135deg,#17231a,#53634d)]" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101810] via-[#101810]/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                  <div><h2 className="font-serif text-[32px] leading-none tracking-[-.025em] sm:text-[36px]">{selectedTitle}</h2><p className="mt-1 text-[10px] text-white/65">{selectedCountry.region_name} · {selectedCountry.code}</p></div>
                  <span className="mb-0.5 rounded border border-white/30 bg-black/20 px-2 py-1 text-[10px] font-semibold tracking-[.12em] text-white/90">{selectedCountry.code}</span>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                {selectedProfile?.tagline && <p className="text-[11px] font-semibold text-[#e3c783]">{selectedProfile.tagline}</p>}
                <p className="mt-1.5 text-[12px] leading-[1.7] text-white/75">{selectedIntro || 'This national profile is being developed. The country remains part of the continental collection; published national information will appear here as it completes review.'}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="border border-white/15 bg-white/[.045] p-2.5"><p className="text-[8px] font-bold uppercase tracking-[.16em] text-[#d7bd7d]">National profile</p><p className="mt-1 text-[10px] font-medium text-white/90">{selectedProfile ? 'Published' : 'In development'}</p></div>
                  <div className="border border-white/15 bg-white/[.045] p-2.5"><p className="text-[8px] font-bold uppercase tracking-[.16em] text-[#d7bd7d]">Country stories</p><p className="mt-1 text-[10px] font-medium text-white/90">{selectedStory ? 'Published collection' : 'Being developed'}</p></div>
                </div>
                {selectedCycle && <p className="mt-3 border-l-2 border-[#c49a45] pl-2.5 text-[10px] leading-relaxed text-white/70">{(HOST_STATUS[selectedCycle.status] ?? 'Host-cycle status') + ' · ' + selectedCycle.cycle_year + (selectedCycle.summary ? ' — ' + selectedCycle.summary : '')}</p>}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/15 pt-3"><Link to={'/countries/' + selectedCountry.slug} className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#e4c77f] transition hover:text-white">Explore national story <ArrowUpRight className="h-3.5 w-3.5" /></Link><span className="text-[9px] text-white/45">Permanent country profile</span></div>
              </div>
            </> : <div className="p-6 text-sm text-white/70">Select a country to explore its national story.</div>}
          </aside>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#dedbd2] pt-3 text-[9px] leading-relaxed text-[#858980]">
          <p>The country index is a navigation framework, not a claim that every national profile is complete.</p>
          <Link to="/africa-spectacle" className="inline-flex shrink-0 items-center gap-1 font-semibold uppercase tracking-[.12em] text-[#796034] hover:text-[#273128]">About AFRICA SPECTACLE <ArrowUpRight className="h-3 w-3" /></Link>
        </div>
      </section>
    </main>
  );
}
