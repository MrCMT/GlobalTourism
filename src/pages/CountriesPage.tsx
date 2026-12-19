import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Globe2, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase/client';
import { useAfricanCountries } from '../hooks/useAfricanCountries';

type CountryStory = {
  country_code: string;
  introduction: string;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};

type CountryProfileSummary = {
  country_code: string;
  introduction: string | null;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};

type HostCycle = {
  country_code: string;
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

const REGION_ORDER = [
  'Northern Africa',
  'Western Africa',
  'Central Africa',
  'Eastern Africa',
  'Southern Africa',
];

export function CountriesPage() {
  const countriesQuery = useAfricanCountries();
  const profiles = useQuery({
    queryKey: ['countries-published-profiles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_profiles')
        .select('country_code,introduction,hero_image_url,hero_image_alt')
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
        .eq('is_published', true)
        .eq('status', 'published')
        .order('display_order');
      if (error) throw error;
      return (data ?? []) as CountryStory[];
    },
  });
  const hostCycles = useQuery({
    queryKey: ['countries-public-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('africa_spectacle_host_cycles')
        .select('country_code,cycle_year,edition_number,status,summary')
        .eq('is_public', true)
        .order('cycle_year')
        .order('edition_number');
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
  });

  const countries = countriesQuery.data ?? [];
  const regions = useMemo(() => {
    const available = new Set(countries.map(country => country.region_name));
    return REGION_ORDER.filter(region => available.has(region));
  }, [countries]);
  const [activeRegion, setActiveRegion] = useState('All regions');
  const [searchTerm, setSearchTerm] = useState('');

  const profileByCode = useMemo(
    () => new Map((profiles.data ?? []).map(item => [item.country_code.trim(), item])),
    [profiles.data],
  );
  const storyByCode = useMemo(
    () => new Map((stories.data ?? []).map(item => [item.country_code.trim(), item])),
    [stories.data],
  );
  const cyclesByCode = useMemo(
    () => new Map((hostCycles.data ?? []).map(item => [item.country_code.trim(), item])),
    [hostCycles.data],
  );

  const filteredCountries = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    return countries.filter(country => {
      const matchesRegion = activeRegion === 'All regions' || country.region_name === activeRegion;
      const matchesSearch = !query
        || country.name.toLocaleLowerCase().includes(query)
        || country.code.toLocaleLowerCase().includes(query)
        || country.region_name.toLocaleLowerCase().includes(query);
      return matchesRegion && matchesSearch;
    });
  }, [countries, activeRegion, searchTerm]);

  const profileDataAvailable = !profiles.isError && !stories.isError && !hostCycles.isError;
  const clearFilters = () => {
    setSearchTerm('');
    setActiveRegion('All regions');
  };

  return (
    <main data-route="/countries" className="min-h-screen bg-[#f7f6f2] text-[#171d18]">
      <section className="border-b border-[#e4e1d8] bg-[#101810] text-[#f7f3e9]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8 lg:py-6">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d7b76d]">AFRICA SPECTACLE / THE COUNTRIES</p>
            <h1 className="mt-1.5 font-serif text-2xl leading-tight sm:text-3xl">Explore Africa, country by country.</h1>
            <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-white/70">Five regional worlds. Distinct national stories. Start with a country.</p>
          </div>
          <Link to="/africa-spectacle" className="inline-flex shrink-0 items-center gap-1.5 self-start border-b border-[#d7b76d]/70 pb-1 text-[11px] font-semibold text-[#f1dca8] transition hover:text-white md:self-auto">
            About the institution <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <div className="grid gap-3 border-b border-[#e2dfd6] pb-4 lg:grid-cols-[minmax(240px,1fr)_auto] lg:items-center">
          <label className="relative block min-w-0">
            <span className="sr-only">Search countries or regions</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777d75]" />
            <input
              type="search"
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
              placeholder="Search a country or region"
              className="h-10 w-full rounded-md border border-[#d9d8d0] bg-white pl-10 pr-10 text-sm text-[#202820] placeholder:text-[#858980] focus:border-[#b18b43] focus:outline-none focus:ring-2 focus:ring-[#c49a45]/15"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#737a72] hover:bg-[#f0efe9]">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-0.5" aria-label="Filter countries by region">
            {['All regions', ...regions].map(region => (
              <button
                key={region}
                type="button"
                onClick={() => setActiveRegion(region)}
                aria-pressed={activeRegion === region}
                className={activeRegion === region
                  ? 'shrink-0 rounded-md border border-[#18231a] bg-[#18231a] px-3 py-2 text-[11px] font-semibold text-white'
                  : 'shrink-0 rounded-md border border-[#d9d8d0] bg-white px-3 py-2 text-[11px] font-medium text-[#505950] transition hover:border-[#b18b43] hover:text-[#18231a]'}
              >
                {region === 'All regions' ? 'All regions' : region.replace(' Africa', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <h2 className="font-serif text-lg text-[#202820]">{activeRegion === 'All regions' ? 'The country collection' : activeRegion}</h2>
            <span className="rounded-full border border-[#e1dfd7] bg-white px-2 py-0.5 text-[10px] font-medium tabular-nums text-[#777d75]">
              {countriesQuery.isLoading ? '—' : filteredCountries.length}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#777d75]">
            <span className="hidden items-center gap-1.5 sm:inline-flex"><Globe2 className="h-3.5 w-3.5" />{countries.length} active countries</span>
            {(searchTerm || activeRegion !== 'All regions') && (
              <button type="button" onClick={clearFilters} className="font-semibold text-[#72551f] underline underline-offset-4">Clear filters</button>
            )}
          </div>
        </div>

        {countriesQuery.isLoading && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5" aria-label="Loading countries">
            {Array.from({ length: 10 }).map((_, index) => <div key={index} className="h-56 animate-pulse rounded-md border border-[#e4e1d8] bg-white" />)}
          </div>
        )}

        {countriesQuery.isError && (
          <div role="alert" className="rounded-md border border-[#e2d5bd] bg-white p-4 text-sm text-[#5d625a]">
            The country index could not be loaded. Please try again shortly.
          </div>
        )}

        {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredCountries.map(country => {
              const profile = profileByCode.get(country.code);
              const story = storyByCode.get(country.code);
              const cycle = cyclesByCode.get(country.code);
              const state = profile
                ? 'Published country profile'
                : story
                  ? 'Story collection published'
                  : cycle
                    ? HOST_STATUS[cycle.status] ?? 'Host status to be verified'
                    : 'Story in development';
              const image = profile?.hero_image_url ?? story?.hero_image_url ?? null;
              const imageAlt = profile?.hero_image_alt ?? story?.hero_image_alt ?? country.name;

              return (
                <Link
                  key={country.code}
                  to={'/countries/' + country.slug}
                  aria-label={'Explore ' + country.name + ', ' + country.region_name}
                  className="group min-w-0 overflow-hidden rounded-md border border-[#e1dfd7] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#c4a15c] hover:shadow-[0_8px_24px_rgba(20,28,20,.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18b43]"
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#26392b]">
                    {image ? (
                      <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" />
                    ) : (
                      <div className="absolute inset-0 flex items-end justify-between bg-[radial-gradient(ellipse_at_80%_15%,rgba(215,183,109,.25),transparent_45%),linear-gradient(135deg,#1c2a20,#66745c)] p-3.5">
                        <span className="text-[9px] font-semibold uppercase tracking-[.16em] text-white/75">{country.region_name}</span>
                        <span className="font-serif text-3xl text-white/25">{country.code}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 rounded-sm border border-white/35 bg-black/35 px-2 py-1 text-[9px] font-medium text-white backdrop-blur-sm">{country.region_name}</span>
                  </div>
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="min-w-0">
                        <p className="text-[9px] font-semibold uppercase tracking-[.13em] text-[#8b7040]">{country.code}</p>
                        <h3 className="mt-0.5 truncate font-serif text-base leading-tight text-[#202820] sm:text-lg">{country.name}</h3>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9c7b3c] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 truncate border-t border-[#eeece6] pt-2 text-[10px] text-[#777d75]">{state}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length === 0 && (
          <div className="rounded-md border border-dashed border-[#d8d5cb] bg-white px-5 py-10 text-center">
            <Search className="mx-auto h-5 w-5 text-[#92978f]" />
            <h3 className="mt-2 font-serif text-lg text-[#202820]">No countries match that search.</h3>
            <p className="mt-1 text-xs text-[#777d75]">Try another country name or select a different region.</p>
            <button type="button" onClick={clearFilters} className="mt-3 text-[11px] font-semibold text-[#72551f] underline underline-offset-4">Clear search and filters</button>
          </div>
        )}

        {!profileDataAvailable && !countriesQuery.isLoading && !countriesQuery.isError && (
          <p role="status" className="mt-4 rounded-md border border-[#e7e1d3] bg-white px-3 py-2 text-[11px] text-[#777d75]">
            The country index is available; some published profile or host information could not be retrieved.
          </p>
        )}

        <p className="mt-5 border-t border-[#e2dfd6] pt-3 text-[11px] leading-relaxed text-[#777d75]">
          The country index is a navigation framework, not a claim that every national profile is complete. Published information is subject to source review, editorial approval and media-rights checks.
        </p>
      </section>
    </main>
  );
}
