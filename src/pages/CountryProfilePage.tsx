import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, BookOpen, Film, Globe2, Landmark, Leaf, MapPin, PlayCircle, Users } from 'lucide-react';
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

type CountrySectionLink = { label: string; to: string };
type CountryChapter = {
  id: string;
  title: string;
  summary: string;
  content?: Record<string, unknown>;
  links: CountrySectionLink[];
  icon: typeof Leaf;
};

const KENYA_SECTIONS: CountryChapter[] = [
  { id: 'living-planet', icon: Leaf, title: 'The Living Planet', summary: 'Explore Kenya’s ecosystems and wildlife, including the Kenyan chapter of the shared Serengeti–Mara Great Migration.', links: [{ label: 'The Great Migration', to: '/countries/kenya/living-planet/great-migration' }, { label: 'Wildlife intelligence', to: '/intelligence' }] },
  { id: 'people-civilisations', icon: Users, title: 'People & Civilisations', summary: 'Kenya’s communities, histories, knowledge, identities and contemporary life.', links: [{ label: 'Culture & creativity', to: '/countries/kenya/culture' }] },
  { id: 'culture-creativity', icon: BookOpen, title: 'Culture & Creativity', summary: 'Food, music, heritage and creative expression across Kenya.', links: [{ label: 'Explore culture & food', to: '/countries/kenya/culture' }] },
  { id: 'places-journeys', icon: MapPin, title: 'Places & Journeys', summary: 'Kenya’s destinations and visitor journeys, separate from any one national edition.', links: [{ label: 'Explore Kenya destinations', to: '/countries/kenya/places' }, { label: 'Travel information', to: '/countries/kenya/travel' }] },
  { id: 'business-enterprise', icon: Globe2, title: 'Business & Enterprise', summary: 'Kenyan enterprise, agriculture, innovation, production, trade and opportunity.', links: [{ label: 'Explore enterprise', to: '/countries/kenya/business' }] },
  { id: 'institutions-opportunities', icon: Landmark, title: 'Institutions & Opportunities', summary: 'Public institutions, national capabilities, investment context and opportunities to connect with Kenya.', links: [{ label: 'Institutional participation', to: '/participate' }, { label: 'Business & enterprise', to: '/countries/kenya/business' }] },
];

const SECTION_ICONS: Record<string, typeof Leaf> = {
  'living-planet': Leaf,
  'people-civilisations': Users,
  'culture-creativity': BookOpen,
  'places-journeys': MapPin,
  'business-enterprise': Globe2,
  'institutions-opportunities': Landmark,
};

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

function getPublishedBody(content?: Record<string, unknown>): string[] {
  if (!content) return [];
  const values: unknown[] = [content.body, content.description, content.editorial];
  const paragraphs = content.paragraphs;
  if (Array.isArray(paragraphs)) values.push(...paragraphs);
  return values.filter((value): value is string => typeof value === 'string' && value.trim().length > 0);
}

type CountryFilm = { title?: string; description?: string; video_url?: string; thumbnail_url?: string };

function getCountryFilms(content?: Record<string, unknown>): CountryFilm[] {
  const films = content?.videos;
  if (!Array.isArray(films)) return [];
  return films.filter((item): item is CountryFilm => {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return typeof candidate.video_url === 'string' && /^https:\/\//i.test(candidate.video_url);
  }).slice(0, 10);
}

export function CountryProfilePage() {
  const { countrySlug = '' } = useParams();
  const countryQuery = useAfricanCountry(countrySlug);
  const country = countryQuery.data;
  const profile = usePublishedCountryProfile(country?.code);
  const sections = usePublishedCountrySections(country?.code);
  const [activeChapter, setActiveChapter] = useState('overview');
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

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

  const isKenya = country?.code === 'KE';
  const publishedSections = sections.data ?? [];
  const chapters = useMemo<CountryChapter[]>(() => {
    if (publishedSections.length > 0) {
      return publishedSections.filter(section => !(isKenya && section.section_key === 'film-video-experience')).map(section => ({
        id: section.section_key,
        title: section.title,
        summary: section.summary ?? '',
        content: section.content,
        links: getCountrySectionLinks(section.content),
        icon: SECTION_ICONS[section.section_key] ?? BookOpen,
      }));
    }
    return isKenya ? KENYA_SECTIONS : [];
  }, [publishedSections, isKenya]);

  const selectedChapter = activeChapter === 'overview'
    ? null
    : activeChapter === 'film-video-experience'
      ? { id: 'film-video-experience', title: 'Film & Video Experience', summary: 'A curated moving-image window into Kenya, featuring destination films and authentic experiences.' }
      : chapters.find(chapter => chapter.id === activeChapter) ?? null;

  if (countryQuery.isLoading) {
    return <main className="min-h-[60vh] bg-[#f6f0e4] px-5 py-20 text-[#1c241b]"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">AFRICA SPECTACLE · Countries</p><h1 className="mt-4 font-serif text-4xl">Loading country profile…</h1></div></main>;
  }

  if (countryQuery.isError || !country) {
    return <main className="min-h-[60vh] bg-[#f6f0e4] px-5 py-20 text-[#1c241b]"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">Country not found</p><h1 className="mt-4 font-serif text-4xl">{countryQuery.isError ? 'The country profile could not be loaded.' : 'This country is not in the current African index.'}</h1><Link to="/countries" className="mt-7 inline-flex items-center gap-2 font-bold text-[#76571f] underline">Return to countries <ArrowUpRight className="h-4 w-4" /></Link></div></main>;
  }

  const profileData = profile.data;
  const storyData = story.data;
  const heroImage = profileData?.hero_image_url ?? storyData?.hero_image_url;
  const heroAlt = profileData?.hero_image_alt ?? storyData?.hero_image_alt ?? country.name;
  const introduction = profileData?.introduction ?? storyData?.introduction ?? (isKenya
    ? 'Kenya is the founding home of AFRICA SPECTACLE. This permanent country profile brings together the country’s living planet, people, culture, places, enterprise and visitor information. It is distinct from the time-bound Kenya Experience 2027 edition.'
    : 'This country has a permanent place in the AFRICA SPECTACLE country index. Its national collection will be expanded as researched stories, verified information and rights-cleared media are approved for publication.');
  const films = getCountryFilms(publishedSections.find(section => section.section_key === 'film-video-experience')?.content);

  const selectChapter = (chapterId: string) => {
    setActiveChapter(chapterId);
    setMobileNavigationOpen(false);
  };

  const chapterButton = (id: string, title: string) => (
    <button key={id} type="button" onClick={() => selectChapter(id)}
      aria-current={activeChapter === id ? 'page' : undefined}
      className={`w-full border-l-2 px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-[.12em] transition-colors ${activeChapter === id ? 'border-[#98702c] bg-[#eee5d2] text-[#5d451b]' : 'border-transparent text-[#68675c] hover:bg-[#f2ecdf] hover:text-[#1c241b]'}`}>
      {title}
    </button>
  );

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

    <section className="mx-auto max-w-[1320px] px-5 py-10 sm:px-10 lg:py-14">
      <div className="mb-5 flex items-center justify-between gap-4 lg:hidden">
        <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Explore {country.name}</p>
        <button type="button" onClick={() => setMobileNavigationOpen(open => !open)} aria-expanded={mobileNavigationOpen} className="border border-[#cfc3aa] px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#76571f]">
          {mobileNavigationOpen ? 'Close chapters' : 'Choose a chapter'}
        </button>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-28">
          <div className="hidden border border-[#d9cfb9] bg-white py-3 lg:block">
            <p className="px-4 pb-3 pt-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Country chapters</p>
            {chapterButton('overview', 'Country overview')}
            {chapters.map(chapter => chapterButton(chapter.id, chapter.title))}
            {isKenya && chapterButton('film-video-experience', 'Film & video experience')}
          </div>
          {mobileNavigationOpen && <div className="border border-[#d9cfb9] bg-white py-3 lg:hidden">
            {chapterButton('overview', 'Country overview')}
            {chapters.map(chapter => chapterButton(chapter.id, chapter.title))}
            {isKenya && chapterButton('film-video-experience', 'Film & video experience')}
          </div>}
          <div className="mt-5 hidden border border-[#d9cfb9] bg-[#eee5d2] p-5 lg:block">
            <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#98702c]">The national edition</p>
            <h3 className="mt-2 font-serif text-xl">The Kenya Experience · 2027</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#68675c]">A time-bound national edition within Kenya’s permanent country story.</p>
            {isKenya && <Link to="/editions/kenya-2027" className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#76571f] underline">Enter the edition <ArrowUpRight className="h-3 w-3" /></Link>}
          </div>
        </aside>

        <div className="min-w-0">
          {activeChapter === 'overview' ? <section aria-labelledby="country-overview-title">
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">The permanent country collection</p>
            <h2 id="country-overview-title" className="mt-3 font-serif text-3xl sm:text-5xl">{country.name} · the complete story.</h2>
            <p className="mt-5 max-w-4xl text-sm leading-[2] text-[#68675c]">The country profile brings the national story together in one continuous place: its living planet, people and civilisations, cultures, destinations, enterprise and institutions. Choose a chapter to explore its information without losing sight of the wider country context.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {chapters.map(chapter => {
                const Icon = chapter.icon;
                return <button key={chapter.id} type="button" onClick={() => selectChapter(chapter.id)} className="group border border-[#d9cfb9] bg-white p-6 text-left transition-colors hover:border-[#98702c]">
                  <Icon className="h-6 w-6 text-[#98702c]" />
                  <h3 className="mt-4 font-serif text-2xl">{chapter.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#68675c]">{chapter.summary || 'Explore this published country chapter.'}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#76571f]">Explore chapter <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </button>;
              })}
              {isKenya && <button type="button" onClick={() => selectChapter('film-video-experience')} className="group border border-[#cbb98f] bg-[#101810] p-6 text-left text-white transition-colors hover:border-[#e5c579]">
                <Film className="h-6 w-6 text-[#e5c579]" /><h3 className="mt-4 font-serif text-2xl">Film & Video Experience</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">A curated screen experience for Kenya destination films and real journeys.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#e5c579]">View films <ArrowUpRight className="h-3.5 w-3.5" /></span>
              </button>}
            </div>
            {isKenya && <div className="mt-8 border border-[#cbb98f] bg-[#101810] p-6 text-white sm:p-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">A national edition · 23–25 July 2027</p>
              <h3 className="mt-3 font-serif text-2xl">THE KENYA EXPERIENCE 2027</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">The inaugural national edition is maintained separately from this permanent country profile.</p>
              <Link to="/editions/kenya-2027" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0d58f] underline">Enter the edition <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>}
          </section> : activeChapter === 'film-video-experience' && isKenya ? <section aria-labelledby="country-films-title">
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">Magical Kenya · destination films</p>
            <h2 id="country-films-title" className="mt-3 font-serif text-3xl sm:text-5xl">Kenya, experienced on screen.</h2>
            <p className="mt-5 max-w-4xl text-sm leading-[2] text-[#68675c]">A dedicated collection for films that bring Kenya’s destinations, landscapes, wildlife, culture and visitor experiences to life. The films will sit within the country story as an additional way to experience Kenya; they do not replace or interrupt the country information.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
              {Array.from({ length: 10 }, (_, index) => {
                const film = films[index];
                return <article key={index} className="overflow-hidden border border-[#d9cfb9] bg-white">
                  <div className="relative aspect-video bg-[#101810]">
                    {film?.thumbnail_url && <img src={film.thumbnail_url} alt={film.title || `Kenya destination film ${index + 1}`} className="absolute inset-0 h-full w-full object-cover" />}
                    {film?.video_url ? <a href={film.video_url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${film.title || `Kenya destination film ${index + 1}`}`} className="absolute inset-0 flex items-center justify-center bg-black/20 text-white hover:bg-black/35"><PlayCircle className="h-12 w-12" /></a> : <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/70"><Film className="h-8 w-8 text-[#e5c579]" /><span className="text-[10px] font-extrabold uppercase tracking-[.2em]">Film position {String(index + 1).padStart(2, '0')}</span></div>}
                  </div>
                  <div className="p-5">
                    <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">{film ? 'Published film' : 'Awaiting film upload'}</p>
                    <h3 className="mt-2 font-serif text-xl">{film?.title || 'Title to be added'}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#68675c]">{film?.description || 'This position is reserved for an approved Kenya destination film. Film title, description and viewing link will be added when the media asset is supplied and cleared for publication.'}</p>
                  </div>
                </article>;
              })}
            </div>
          </section> : selectedChapter ? <section aria-labelledby="selected-chapter-title">
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">{country.name} · country chapter</p>
            <h2 id="selected-chapter-title" className="mt-3 font-serif text-3xl sm:text-5xl">{selectedChapter.title}</h2>
            {selectedChapter.summary && <p className="mt-5 max-w-4xl text-base leading-[1.9] text-[#68675c]">{selectedChapter.summary}</p>}
            {getPublishedBody(selectedChapter.content).map((paragraph, index) => <p key={index} className="mt-5 max-w-4xl text-sm leading-[2] text-[#68675c]">{paragraph}</p>)}
            {selectedChapter.links.length > 0 && <div className="mt-8 flex flex-wrap gap-3">{selectedChapter.links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 border border-[#cbb98f] bg-white px-5 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#76571f]">{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div>}
            {!selectedChapter.summary && getPublishedBody(selectedChapter.content).length === 0 && selectedChapter.links.length === 0 && <p className="mt-6 border border-[#d9cfb9] bg-white p-6 text-sm leading-relaxed text-[#68675c]">This chapter has been created in the country navigation. Its detailed information will appear here when researched content is published and approved.</p>}
          </section> : <section className="border border-[#d9cfb9] bg-white p-8"><h2 className="font-serif text-3xl">Country chapter in development.</h2><p className="mt-4 text-sm leading-relaxed text-[#68675c]">Detailed national information will be published after research, source checks and approval.</p></section>}
        </div>
      </div>
    </section>
  </main>;
}
