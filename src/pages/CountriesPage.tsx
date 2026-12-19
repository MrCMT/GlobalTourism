import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Globe2, Search, X } from 'lucide-react';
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

type CountryPreview = {
  name: string;
  code: string;
  region: string;
  slug: string;
  state: string;
  introduction: string;
  image: string | null;
  imageAlt: string;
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
        .select('country_code,country_name,cycle_year,edition_number,status,summary')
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
  const [selectedCountry, setSelectedCountry] = useState<CountryPreview | null>(null);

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

  const pageHasError = countriesQuery.isError || profiles.isError || stories.isError || hostCycles.isError;

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171d18]">
      <section className="border-b border-[#e4e1d8] bg-[#101810] text-[#f7f3e9]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-4 py-7 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-9">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d7b76d]">AFRICA SPECTACLE / THE COUNTRIES</p>
            <h1 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">Explore Africa, country by country.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">Five regional worlds. Distinct national stories. Begin with a country and explore what makes it its own.</p>
          </div>
          <Link to="/africa-spectacle" className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[#d7b76d]/70 pb-1 text-xs font-semibold text-[#f1dca8] transition hover:text-white lg:self-auto">
            About the institution <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3 border-b border-[#e2dfd6] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <label className="relative block w-full max-w-xl">
              <span className="sr-only">Search countries or regions</span>
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777d75]" />
              <input
                type="search"
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
                placeholder="Search a country or region"
                className="h-11 w-full rounded-md border border-[#d9d8d0] bg-white pl-10 pr-10 text-sm text-[#202820] placeholder:text-[#858980] focus:border-[#b18b43] focus:outline-none focus:ring-2 focus:ring-[#c49a45]/15"
              />
              {searchTerm && (
                <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#737a72] hover:bg-[#f0efe9]">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <div className="hidden items-center gap-2 text-xs text-[#737a72] sm:flex">
              <Globe2 className="h-4 w-4" />
              <span>{countriesQuery.isLoading ? 'Loading countries' : countries.length + ' countries'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Filter countries by region">
            {['All regions', ...regions].map(region => (
              <button
                key={region}
                type="button"
                onClick={() => setActiveRegion(region)}
                aria-pressed={activeRegion === region}
                className={activeRegion === region
                  ? 'shrink-0 rounded-md border border-[#18231a] bg-[#18231a] px-3 py-2 text-xs font-semibold text-white'
                  : 'shrink-0 rounded-md border border-[#d9d8d0] bg-white px-3 py-2 text-xs font-medium text-[#505950] transition hover:border-[#b18b43] hover:text-[#18231a]'}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 py-4">
          <div>
            <h2 className="font-serif text-xl text-[#202820]">{activeRegion === 'All regions' ? 'The country collection' : activeRegion}</h2>
            <p className="mt-0.5 text-xs text-[#777d75]">{searchTerm ? 'Matching countries' : 'Select a country to view its national profile'}</p>
          </div>
          <p className="shrink-0 text-xs tabular-nums text-[#777d75]">{countriesQuery.isLoading ? '—' : filteredCountries.length + ' shown'}</p>
        </div>

        {countriesQuery.isLoading && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading countries">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-52 animate-pulse rounded-lg border border-[#e4e1d8] bg-white" />)}
          </div>
        )}

        {pageHasError && (
          <div role="alert" className="rounded-lg border border-[#e2d5bd] bg-white p-4 text-sm text-[#5d625a]">
            Some country information could not be loaded. You can still use the country directory if the country list is available; please try again later for missing profile details.
          </div>
        )}

        {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCountries.map(country => {
              const profile = profileByCode.get(country.code);
              const story = storyByCode.get(country.code);
              const cycle = cyclesByCode.get(country.code);
              const state = profile
                ? 'Profile published'
                : story
                  ? 'Story collection published'
                  : cycle
                    ? HOST_STATUS[cycle.status] ?? 'Host status to be verified'
                    : 'Story in development';
              const introduction = profile?.introduction ?? story?.introduction ?? cycle?.summary ?? 'The national collection is being developed through research, local perspectives, source verification and editorial review.';
              const image = profile?.hero_image_url ?? story?.hero_image_url ?? null;
              const imageAlt = profile?.hero_image_alt ?? story?.hero_image_alt ?? country.name;

              return (
                <article key={country.code} className="group overflow-hidden rounded-lg border border-[#e1dfd7] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#c4a15c] hover:shadow-[0_8px_24px_rgba(20,28,20,.08)]">
                  <button
                    type="button"
                    onClick={() => setSelectedCountry({ name: country.name, code: country.code, region: country.region_name, slug: country.slug, state, introduction, image, imageAlt })}
                    className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#b18b43]"
                    aria-label={'Preview ' + country.name}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-[linear-gradient(135deg,#26392b,#64745b)]">
                      {image ? (
                        <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
                      ) : (
                        <div className="absolute inset-0 flex items-end justify-between p-4">
                          <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/75">{country.region_name}</span>
                          <span className="font-serif text-4xl text-white/20">{country.code}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-sm border border-white/35 bg-black/35 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm">{country.region_name}</span>
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[.13em] text-[#8b7040]">{country.code}</p>
                          <h3 className="mt-1 font-serif text-xl leading-tight text-[#202820]">{country.name}</h3>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#9c7b3c] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                      <p className="mt-3 border-t border-[#eeece6] pt-2.5 text-[11px] text-[#777d75]">{state}</p>
                    </div>
                  </button>
                  <Link to={'/countries/' + country.slug} className="flex min-h-10 items-center justify-between border-t border-[#eeece6] px-3.5 text-xs font-semibold text-[#72551f] transition hover:bg-[#faf8f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#b18b43]">
                    Open country profile <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        {!countriesQuery.isLoading && !countriesQuery.isError && filteredCountries.length === 0 && (
          <div className="rounded-lg border border-dashed border-[#d8d5cb] bg-white px-5 py-12 text-center">
            <Search className="mx-auto h-6 w-6 text-[#92978f]" />
            <h3 className="mt-3 font-serif text-xl text-[#202820]">No countries match that search.</h3>
            <p className="mt-1 text-sm text-[#777d75]">Try another country name or select a different region.</p>
            <button type="button" onClick={() => { setSearchTerm(''); setActiveRegion('All regions'); }} className="mt-4 text-xs font-semibold text-[#72551f] underline underline-offset-4">Clear search and filters</button>
          </div>
        )}

        <p className="mt-6 border-t border-[#e2dfd6] pt-4 text-xs leading-relaxed text-[#777d75]">The country index is a navigation framework, not a claim that every national profile is complete. Published country information is subject to source review, editorial approval and media-rights checks.</p>
      </section>

      {selectedCountry && (
        <div className="fixed inset-0 z-[100]" role="presentation">
          <button type="button" aria-label="Close country preview" onClick={() => setSelectedCountry(null)} className="absolute inset-0 bg-black/55" />
          <aside role="dialog" aria-modal="true" aria-labelledby="country-preview-title" className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-[#d6c49d] bg-[#f7f6f2] text-[#202820] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e1dfd7] px-5 py-4">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#8b7040]">Country preview · {selectedCountry.code}</p>
              <button type="button" onClick={() => setSelectedCountry(null)} aria-label="Close" className="rounded-md p-2 text-[#596158] hover:bg-[#ebe9e1]"><X className="h-5 w-5" /></button>
            </div>
            {selectedCountry.image && <img src={selectedCountry.image} alt={selectedCountry.imageAlt} className="aspect-[16/9] w-full object-cover" />}
            <div className="flex-1 overflow-y-auto p-5">
              <p className="text-xs font-medium text-[#8b7040]">{selectedCountry.region}</p>
              <h2 id="country-preview-title" className="mt-2 font-serif text-3xl">{selectedCountry.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5e655d]">{selectedCountry.introduction}</p>
              <p className="mt-5 border-t border-[#e1dfd7] pt-3 text-xs text-[#777d75]">{selectedCountry.state}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#777d75]">A country appearing in this index does not imply that its full national profile is complete.</p>
            </div>
            <div className="border-t border-[#e1dfd7] p-4">
              <Link to={'/countries/' + selectedCountry.slug} onClick={() => setSelectedCountry(null)} className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#18231a] px-4 py-3 text-xs font-bold text-[#f3dfad] transition hover:bg-[#26372a]">Open full country profile <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
