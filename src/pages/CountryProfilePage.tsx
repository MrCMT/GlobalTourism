import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, BookOpen, Globe2, Leaf, MapPin, Users } from 'lucide-react';
import { AFRICAN_COUNTRIES } from '../data/african-countries';
import { supabase } from '../services/supabase/client';

type CountryStory = {
  country_name: string;
  title: string;
  introduction: string;
  hero_image_url: string | null;
  hero_image_alt: string | null;
};

const slugify = (value: string) => value.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const KENYA_SECTIONS = [
  { id: 'living-planet', icon: Leaf, title: 'The Living Planet', description: 'Explore Kenya’s ecosystems and wildlife, including the Kenyan chapter of the shared Serengeti–Mara Great Migration.', links: [{ label: 'The Great Migration', to: '/countries/kenya/living-planet/great-migration' }, { label: 'Wildlife intelligence', to: '/intelligence' }] },
  { id: 'people-civilisations', icon: Users, title: 'People & Civilisations', description: 'Kenya’s communities, histories, knowledge, identities and contemporary life.', links: [{ label: 'Culture & creativity', to: '/countries/kenya/culture' }] },
  { id: 'culture-creativity', icon: BookOpen, title: 'Culture & Creativity', description: 'Food, music, heritage and creative expression across Kenya.', links: [{ label: 'Explore culture & food', to: '/countries/kenya/culture' }] },
  { id: 'places-journeys', icon: MapPin, title: 'Places & Journeys', description: 'Kenya’s destinations and visitor journeys, separate from any one national edition.', links: [{ label: 'Explore Kenya destinations', to: '/countries/kenya/places' }, { label: 'Travel information', to: '/countries/kenya/travel' }] },
  { id: 'business-enterprise', icon: Globe2, title: 'Business & Enterprise', description: 'Kenyan enterprise, agriculture, innovation, production, trade and opportunity.', links: [{ label: 'Explore enterprise', to: '/countries/kenya/business' }] },
];

export function CountryProfilePage() {
  const { countrySlug = '' } = useParams();
  const country = AFRICAN_COUNTRIES.find(item => slugify(item.name) === countrySlug);

  const story = useQuery({
    queryKey: ['public-country-profile', country?.code],
    enabled: Boolean(country),
    queryFn: async () => {
      if (!country) return null;
      const { data, error } = await supabase.from('country_story_collections')
        .select('country_name,title,introduction,hero_image_url,hero_image_alt')
        .eq('country_name', country.name).eq('is_published', true).eq('status', 'published')
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as CountryStory | null;
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  if (!country) {
    return <main className="min-h-[60vh] bg-[#f6f0e4] px-5 py-20 text-[#1c241b]"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">Country not found</p><h1 className="mt-4 font-serif text-4xl">This country profile is not in the current working index.</h1><Link to="/countries" className="mt-7 inline-flex items-center gap-2 font-bold text-[#76571f] underline">Return to countries <ArrowUpRight className="h-4 w-4" /></Link></div></main>;
  }

  const isKenya = country.code === 'KE';
  const profile = story.data;

  return <main className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate overflow-hidden bg-[#101810] px-5 pb-16 pt-24 text-white sm:px-10 lg:pb-24 lg:pt-32">
      {profile?.hero_image_url && <img src={profile.hero_image_url} alt={profile.hero_image_alt ?? country.name} className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080d09]/95 via-[#080d09]/75 to-[#080d09]/45" />
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">AFRICA SPECTACLE · COUNTRY PROFILE · {country.code}</p>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.04] sm:text-7xl">{country.name}</h1>
        <p className="mt-7 max-w-3xl text-base leading-[1.9] text-white/80 sm:text-lg">{profile?.introduction ?? (isKenya ? 'Kenya is the founding home of AFRICA SPECTACLE. This permanent country profile brings together the country’s living planet, people, culture, places, enterprise and visitor information. It is distinct from the time-bound Kenya Experience 2027 edition.' : 'This country has a permanent place in the AFRICA SPECTACLE country index. Its national collection will be expanded as researched stories, verified information and rights-cleared media are approved for publication.')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/countries" className="border border-white/35 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">All countries</Link>
          {isKenya && <Link to="/editions/kenya-2027" className="bg-[#e5c579] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#172016]">The Kenya Experience · 2027</Link>}
        </div>
        {story.isLoading && <p className="mt-5 text-xs text-white/55">Checking the published country collection…</p>}
        {story.isError && <p role="status" className="mt-5 text-xs text-white/70">The published country collection could not be loaded. The country index remains available.</p>}
      </div>
    </section>

    {isKenya ? <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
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
