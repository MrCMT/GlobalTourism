import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, BookOpen, Globe2, Landmark, Leaf, MapPin, Users } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import {
  useAfricanCountry,
  usePublishedCountryProfile,
  usePublishedCountrySections,
} from '../hooks/useAfricanCountries';

type CountryStory = {
  country_code: string;
  introduction: string;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};

const KENYA_SECTIONS = [
  { id: 'living-planet', icon: Leaf, title: 'The Living Planet', description: 'Explore Kenya’s ecosystems and wildlife, including the Kenyan chapter of the shared Serengeti–Mara Great Migration.', links: [{ label: 'The Great Migration', to: '/countries/kenya/living-planet/great-migration' }, { label: 'Wildlife intelligence', to: '/intelligence' }] },
  { id: 'people-civilisations', icon: Users, title: 'People & Civilisations', description: 'Kenya’s communities, histories, knowledge, identities and contemporary life.', links: [{ label: 'Culture & creativity', to: '/countries/kenya/culture' }] },
  { id: 'culture-creativity', icon: BookOpen, title: 'Culture & Creativity', description: 'Food, music, heritage and creative expression across Kenya.', links: [{ label: 'Explore culture & food', to: '/countries/kenya/culture' }] },
  { id: 'places-journeys', icon: MapPin, title: 'Places & Journeys', description: 'Kenya’s destinations and visitor journeys, separate from any one national edition.', links: [{ label: 'Explore Kenya destinations', to: '/countries/kenya/places' }, { label: 'Travel information', to: '/countries/kenya/travel' }] },
  { id: 'business-enterprise', icon: Globe2, title: 'Business & Enterprise', description: 'Kenyan enterprise, agriculture, innovation, production, trade and opportunity.', links: [{ label: 'Explore enterprise', to: '/countries/kenya/business' }] },
  { id: 'institutions-opportunities', icon: Landmark, title: 'Institutions & Opportunities', description: 'Public institutions, national capabilities, investment context and opportunities to connect with Kenya.', links: [{ label: 'Institutional participation', to: '/participate' }, { label: 'Business & enterprise', to: '/countries/kenya/business' }] },
];


type CountrySectionLink = { label: string; to: string };

const SECTION_ICONS = {
  'living-planet': Leaf,
  'people-civilisations': Users,
  'culture-creativity': BookOpen,
  'places-journeys': MapPin,
  'business-enterprise': Globe2,
  'institutions-opportunities': Landmark,
} as const;

function getCountrySectionLinks(content: Record<string, unknown>): CountrySectionLink[] {
  const links = content.links;
  if (!Array.isArray(links)) return [];
  return links.filter((item): item is CountrySectionLink => {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return typeof candidate.label === 'string'
      && typeof candidate.to === 'string'
      && candidate.to.startsWith('/')
      && !candidate.to.startsWith('//');
  });
}

export function CountryProfilePage() {
  const { countrySlug = '' } = useParams();
  const countryQuery = useAfricanCountry(countrySlug);
  const country = countryQuery.data;
  const profile = usePublishedCountryProfile(country?.code);
  const sections = usePublishedCountrySections(country?.code);

  const story = useQuery({
    queryKey: ['public-country-story-collection', country?.code],
    enabled: Boolean(country?.code),
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_collections')
        .select('country_code,introduction,hero_image_url,hero_image_alt')
        .eq('country_code', country?.code as string)
        .eq('is_published', true).eq('status', 'published')
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as CountryStory | null;
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  if (countryQuery.isLoading) {
    return <main className="min-h-[60vh] bg-[#f6f0e4] px-5 py-20 text-[#1c241b]"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">AFRICA SPECTACLE · Countries</p><h1 className="mt-4 font-serif text-4xl">Loading country profile…</h1></div></main>;
  }

  if (countryQuery.isError || !country) {
    return <main className="min-h-[60vh] bg-[#f6f0e4] px-5 py-20 text-[#1c241b]"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">Country not found</p><h1 className="mt-4 font-serif text-4xl">{countryQuery.isError ? 'The country profile could not be loaded.' : 'This country is not in the current African index.'}</h1><Link to="/countries" className="mt-7 inline-flex items-center gap-2 font-bold text-[#76571f] underline">Return to countries <ArrowUpRight className="h-4 w-4" /></Link></div></main>;
  }

  const isKenya = country.code === 'KE';
  const profileData = profile.data;
  const storyData = story.data;
  const heroImage = profileData?.hero_image_url ?? storyData?.hero_image_url;
  const heroAlt = profileData?.hero_image_alt ?? storyData?.hero_image_alt ?? country.name;
  const introduction = profileData?.introduction ?? storyData?.introduction ?? (isKenya
    ? 'Kenya is the founding home of AFRICA SPECTACLE. This permanent country profile brings together the country’s living planet, people, culture, places, enterprise and visitor information. It is distinct from the time-bound Kenya Experience 2027 edition.'
    : 'This country has a permanent place in the AFRICA SPECTACLE country index. Its national collection will be expanded as researched stories, verified information and rights-cleared media are approved for publication.');

  return <main className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate overflow-hidden bg-[#101810] px-5 pb-16 pt-24 text-white sm:px-10 lg:pb-24 lg:pt-32">
      {heroImage && <img src={heroImage} alt={heroAlt} className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080d09]/95 via-[#080d09]/75 to-[#080d09]/45" />
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">AFRICA SPECTACLE · COUNTRY PROFILE · {country.code}</p>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.04] sm:text-7xl">{country.name}</h1>
        {profileData?.tagline && <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-[#e5c579]">{profileData.tagline}</p>}
        <p className="mt-7 max-w-3xl text-base leading-[1.9] text-white/80 sm:text-lg">{introduction}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/countries" className="border border-white/35 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">All countries</Link>
          {isKenya && <Link to="/editions/kenya-2027" className="bg-[#e5c579] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#172016]">The Kenya Experience · 2027</Link>}
        </div>
        {(profile.isLoading || story.isLoading) && <p className="mt-5 text-xs text-white/55">Checking published country information…</p>}
        {(profile.isError || story.isError || sections.isError) && <p role="status" className="mt-5 text-xs text-white/70">Some published country information could not be loaded. The country identity remains available.</p>}
      </div>
    </section>

    <nav aria-label="Country profile chapters" className="sticky top-[86px] z-30 border-b border-[#d8cdb6] bg-[#f6f0e4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1320px] gap-5 overflow-x-auto px-5 py-4 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#76571f] sm:px-10">
        <a href="#country-overview" className="whitespace-nowrap">Overview</a><a href="#living-planet" className="whitespace-nowrap">Living planet</a><a href="#people-civilisations" className="whitespace-nowrap">People</a><a href="#culture-creativity" className="whitespace-nowrap">Culture</a><a href="#places-journeys" className="whitespace-nowrap">Places</a><a href="#business-enterprise" className="whitespace-nowrap">Enterprise</a><a href="#institutions-opportunities" className="whitespace-nowrap">Institutions</a>
      </div>
    </nav>
    <section id="country-overview" className="mx-auto grid max-w-[1320px] gap-6 px-5 py-12 sm:px-10 lg:grid-cols-[1.2fr_.8fr]">
      <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">A country in six dimensions</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">{country.name} · beyond the familiar.</h2><p className="mt-4 max-w-3xl text-sm leading-[1.9] text-[#68675c]">Explore the country through its living planet, people, cultures, destinations, enterprise and institutions. The collection combines the country’s greater story with practical routes for discovery and travel.</p></div>
      <div className="border border-[#d9cfb9] bg-white p-6"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Plan a journey</p><h3 className="mt-2 font-serif text-2xl">From country discovery to travel planning.</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Find destination information, accommodation, safari experiences and flight-search resources.</p><Link to={isKenya ? "/countries/kenya/travel" : "/countries"} className="mt-5 inline-flex text-xs font-bold uppercase tracking-wider text-[#76571f] underline">Plan your visit <ArrowUpRight className="ml-2 h-4 w-4"/></Link></div>
    </section>

    {sections.data && sections.data.length > 0 ? <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
      <div className="flex flex-col gap-4 border-b border-[#d8cdb6] pb-8 md:flex-row md:items-end md:justify-between">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">The permanent country collection</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">{country.name} beyond any single edition.</h2></div>
        <p className="max-w-xl text-sm leading-relaxed text-[#68675c]">This permanent country profile is managed separately from time-bound national editions.</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {sections.data.map(section => {
          const Icon = SECTION_ICONS[section.section_key as keyof typeof SECTION_ICONS];
          const links = getCountrySectionLinks(section.content);
          return <article id={section.section_key} key={section.id} className="border border-[#d9cfb9] bg-white p-6 sm:p-7">
            {Icon && <Icon className="h-6 w-6 text-[#98702c]" />}
            <h3 className="mt-4 font-serif text-2xl">{section.title}</h3>
            {section.summary && <p className="mt-3 text-sm leading-relaxed text-[#68675c]">{section.summary}</p>}
            {links.length > 0 && <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">{links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div>}
          </article>;
        })}
      </div>
      {isKenya && <div className="mt-8 border border-[#cbb98f] bg-[#101810] p-6 text-white sm:p-8">
        <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">A national edition · 23–25 July 2027</p>
        <h3 className="mt-3 font-serif text-2xl">THE KENYA EXPERIENCE 2027</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/75">The inaugural national edition is a time-bound event. Its programme and participation information are maintained separately from this permanent country profile.</p>
        <Link to="/editions/kenya-2027" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0d58f] underline">Enter the edition <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>}
    </section> : isKenya ? <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
      <div className="flex flex-col gap-4 border-b border-[#d8cdb6] pb-8 md:flex-row md:items-end md:justify-between">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">The permanent country collection</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Kenya beyond the edition.</h2></div>
        <p className="max-w-xl text-sm leading-relaxed text-[#68675c]">The Kenya Experience is one national edition. Kenya’s country profile remains a continuing record of the country, its people, capabilities and places.</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {KENYA_SECTIONS.map(({ id, icon: Icon, title, description, links }) => <article id={id} key={id} className="border border-[#d9cfb9] bg-white p-6 sm:p-7">
          <Icon className="h-6 w-6 text-[#98702c]" />
          <h3 className="mt-4 font-serif text-2xl">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#68675c]">{description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">{links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div>
        </article>)}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="border border-[#d9cfb9] bg-[#eee5d2] p-6"><h3 className="font-serif text-2xl">Institutions & Opportunities</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Public-facing organisational profiles and opportunities are shown only when their information and publication status have been verified.</p><Link to="/participate/partners" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">Institutional participation <ArrowUpRight className="h-3.5 w-3.5" /></Link></article>
        <article className="border border-[#d9cfb9] bg-[#101810] p-6 text-white"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">A national edition · 23–25 July 2027</p><h3 className="mt-3 font-serif text-2xl">THE KENYA EXPERIENCE 2027</h3><p className="mt-3 text-sm leading-relaxed text-white/75">The inaugural national edition is a time-bound event. Its programme and participation information are maintained separately from this permanent country profile.</p><Link to="/editions/kenya-2027" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0d58f] underline">Enter the edition <ArrowUpRight className="h-3.5 w-3.5" /></Link></article>
      </div>
    </section> : <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
      <div className="max-w-3xl border border-[#d9cfb9] bg-white p-7 sm:p-9">
        <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">National collection</p>
        <h2 className="mt-3 font-serif text-3xl">A country profile in development.</h2>
        <p className="mt-4 text-sm leading-relaxed text-[#68675c]">This page is the permanent country destination within AFRICA SPECTACLE. Detailed national sections will be published when researched content, source checks and publication approvals are complete. The index entry does not imply that a complete country profile is already available.</p>
        <Link to="/participate" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">Contribute a country story <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>}
  </main>;
}
