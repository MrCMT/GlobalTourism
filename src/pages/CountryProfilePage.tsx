import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, ArrowUpRight, BookOpen, Building2, Compass, Film, Globe2,
  Landmark, Leaf, MapPin, PlayCircle, Sparkles, Users, X
} from 'lucide-react';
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
type CountryFilm = { title?: string; description?: string; video_url?: string; thumbnail_url?: string };

const KENYA_SECTIONS: CountryChapter[] = [
  { id: 'living-planet', icon: Leaf, title: 'Living Planet', summary: 'Kenya’s ecosystems, wildlife and the shared Serengeti–Mara migration story.', links: [{ label: 'The Great Migration', to: '/countries/kenya/living-planet/great-migration' }, { label: 'Wildlife intelligence', to: '/intelligence' }] },
  { id: 'people-civilisations', icon: Users, title: 'People & Civilisations', summary: 'Communities, histories, knowledge, identities and contemporary Kenyan life.', links: [{ label: 'People and culture', to: '/countries/kenya/culture' }] },
  { id: 'culture-creativity', icon: BookOpen, title: 'Culture & Heritage', summary: 'Heritage, food, music, design and creative expression across Kenya.', links: [{ label: 'Explore culture', to: '/countries/kenya/culture' }] },
  { id: 'places-journeys', icon: MapPin, title: 'Destinations & Journeys', summary: 'Landscapes, national parks, coast, cities and visitor journeys.', links: [{ label: 'Explore destinations', to: '/countries/kenya/places' }, { label: 'Travel information', to: '/countries/kenya/travel' }] },
  { id: 'business-enterprise', icon: Building2, title: 'Cities & Enterprise', summary: 'Kenyan enterprise, agriculture, innovation, production, trade and opportunity.', links: [{ label: 'Business and enterprise', to: '/countries/kenya/business' }] },
  { id: 'institutions-opportunities', icon: Landmark, title: 'Institutions & Opportunity', summary: 'Institutions, national capabilities and opportunities to connect with Kenya.', links: [{ label: 'Institutional participation', to: '/participate' }] },
];
const SECTION_ICONS: Record<string, typeof Leaf> = {
  'living-planet': Leaf, 'people-civilisations': Users, 'culture-creativity': BookOpen,
  'places-journeys': MapPin, 'business-enterprise': Building2, 'institutions-opportunities': Landmark,
};
const KENYA_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2200&q=88',
  mara: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1500&q=85',
  amboseli: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=700&q=82',
  lamu: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=700&q=82',
  nairobi: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=700&q=82',
  people: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=82',
  coast: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=82',
  culture: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=82',
  city: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=82',
};

function getCountrySectionLinks(content: Record<string, unknown>): CountrySectionLink[] {
  if (!Array.isArray(content.links)) return [];
  return content.links.filter((item): item is CountrySectionLink => {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return typeof candidate.label === 'string' && typeof candidate.to === 'string'
      && candidate.to.startsWith('/') && !candidate.to.startsWith('//');
  });
}
function getPublishedBody(content?: Record<string, unknown>): string[] {
  if (!content) return [];
  const values: unknown[] = [content.body, content.description, content.editorial];
  if (Array.isArray(content.paragraphs)) values.push(...content.paragraphs);
  return values.filter((value): value is string => typeof value === 'string' && value.trim().length > 0);
}
function getCountryFilms(content?: Record<string, unknown>): CountryFilm[] {
  if (!Array.isArray(content?.videos)) return [];
  return content.videos.filter((item): item is CountryFilm => {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return typeof candidate.video_url === 'string' && /^https:\/\//i.test(candidate.video_url);
  }).slice(0, 10);
}

const chapterImages = [KENYA_IMAGES.hero, KENYA_IMAGES.people, KENYA_IMAGES.culture, KENYA_IMAGES.coast, KENYA_IMAGES.city, KENYA_IMAGES.amboseli];

export function CountryProfilePage() {
  const { countrySlug = '' } = useParams();
  const countryQuery = useAfricanCountry(countrySlug);
  const country = countryQuery.data;
  const profile = usePublishedCountryProfile(country?.code);
  const sections = usePublishedCountrySections(country?.code);
  const [activeChapter, setActiveChapter] = useState('overview');
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [showFilm, setShowFilm] = useState(false);

  const story = useQuery({
    queryKey: ['public-country-story-collection', country?.code],
    enabled: Boolean(country?.code),
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_collections')
        .select('country_code,introduction,hero_image_url,hero_image_alt')
        .eq('country_code', country?.code as string)
        .eq('is_published', true).eq('status', 'published').maybeSingle();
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
      const mapped = publishedSections
        .filter(section => !(isKenya && section.section_key === 'film-video-experience'))
        .map(section => ({
          id: section.section_key, title: section.title, summary: section.summary ?? '',
          content: section.content, links: getCountrySectionLinks(section.content),
          icon: SECTION_ICONS[section.section_key] ?? BookOpen,
        }));
      return isKenya ? KENYA_SECTIONS.map(fallback => mapped.find(item => item.id === fallback.id) ?? fallback) : mapped;
    }
    return isKenya ? KENYA_SECTIONS : [];
  }, [publishedSections, isKenya]);

  if (countryQuery.isLoading) return <main className="min-h-[60vh] bg-[#f6f0e4] px-6 py-24 text-[#1c241b]"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">AFRICA SPECTACLE · Countries</p><h1 className="mt-4 font-serif text-5xl">Loading country profile…</h1></div></main>;
  if (countryQuery.isError || !country) return <main className="min-h-[60vh] bg-[#f6f0e4] px-6 py-24 text-[#1c241b]"><div className="mx-auto max-w-4xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#98702c]">Country not found</p><h1 className="mt-4 font-serif text-4xl">{countryQuery.isError ? 'The country profile could not be loaded.' : 'This country is not in the current African index.'}</h1><Link to="/countries" className="mt-7 inline-flex items-center gap-2 font-bold text-[#76571f] underline">Return to countries <ArrowUpRight className="h-4 w-4" /></Link></div></main>;

  const profileData = profile.data;
  const storyData = story.data;
  const isKenyaProfile = isKenya;
  const heroImage = profileData?.hero_image_url ?? storyData?.hero_image_url ?? (isKenyaProfile ? KENYA_IMAGES.hero : undefined);
  const heroAlt = profileData?.hero_image_alt ?? storyData?.hero_image_alt ?? country.name;
  const introduction = profileData?.introduction ?? storyData?.introduction ?? (isKenyaProfile
    ? 'From the Great Rift Valley to the Indian Ocean, Kenya brings together extraordinary landscapes, wildlife, living cultures, vibrant cities and a spirit of enterprise. This is the permanent story of the country — distinct from the Kenya Experience 2027 national edition.'
    : 'Explore the national story: its living planet, people, cultures, destinations, enterprise and institutions.');
  const films = getCountryFilms(publishedSections.find(section => section.section_key === 'film-video-experience')?.content);
  const featuredFilms = films.slice(0, 4);
  const active = chapters.find(chapter => chapter.id === activeChapter);
  const selectChapter = (id: string) => { setActiveChapter(id); setMobileNavigationOpen(false); };

  const imageForChapter = (id: string, index: number) => {
    if (!isKenyaProfile) return heroImage ?? '';
    const byId: Record<string, string> = {
      'living-planet': KENYA_IMAGES.hero, 'people-civilisations': KENYA_IMAGES.people,
      'culture-creativity': KENYA_IMAGES.culture, 'places-journeys': KENYA_IMAGES.coast,
      'business-enterprise': KENYA_IMAGES.city, 'institutions-opportunities': KENYA_IMAGES.amboseli,
    };
    return byId[id] ?? chapterImages[index % chapterImages.length];
  };

  return <main className="as-country-page bg-[#f6f0e4] text-[#1c241b]">
    <section className="as-country-hero relative isolate flex min-h-[480px] items-end overflow-hidden bg-[#101810] px-5 pb-12 pt-20 text-white sm:px-9 lg:min-h-[540px] lg:pb-16">
      {heroImage && <img src={heroImage} alt={heroAlt} className="absolute inset-0 -z-20 h-full w-full object-cover" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07100a]/90 via-[#07100a]/58 to-[#07100a]/15" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#101810]/70 to-transparent" />
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.28em] text-[#efd18a]"><span className="h-px w-8 bg-[#c49a45]" /> AFRICA SPECTACLE <span className="text-white/55">/</span> COUNTRY PROFILE <span className="text-white/55">/</span> {country.code}</p>
          <h1 className="mt-5 font-serif text-6xl leading-[.98] sm:text-7xl lg:text-[5.6rem]">{profileData?.title || country.name}</h1>
          {profileData?.tagline && <p className="mt-4 text-sm font-semibold uppercase tracking-[.18em] text-[#efd18a]">{profileData.tagline}</p>}
          <p className="mt-5 max-w-2xl text-base leading-[1.85] text-white/85 sm:text-lg">{introduction}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#kenya-discovery" className="inline-flex items-center gap-2 bg-[#c49a45] px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[.14em] text-[#171b14] transition hover:bg-[#e2bd69]">Explore the country <ArrowRight className="h-4 w-4" /></a>
            <a href="#plan-your-visit" className="inline-flex items-center gap-2 border border-white/65 bg-black/15 px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[.14em] text-white transition hover:bg-white/15">Plan your visit <MapPin className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/25 pt-4 text-[10px] font-bold uppercase tracking-[.16em] text-white/80">
          <span>{country.region_name}</span><span className="text-[#d7b45d]">•</span><span>Country code · {country.code}</span><span className="text-[#d7b45d]">•</span><span>{isKenyaProfile ? 'Capital · Nairobi' : 'National profile'}</span>
          <Link to="/countries" className="ml-auto inline-flex items-center gap-1 text-[#f1d58f] hover:text-white">All African countries <ArrowUpRight className="h-3 w-3" /></Link>
        </div>
      </div>
    </section>

    <section id="kenya-discovery" className="mx-auto max-w-[1440px] scroll-mt-28 px-4 py-9 sm:px-7 lg:px-10 lg:py-12">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-[#9a742f]">A country of many worlds</p><h2 className="mt-2 font-serif text-3xl sm:text-4xl">{country.name}, beyond the expected.</h2></div>
        <span className="hidden text-xs text-[#807866] sm:block">Explore the country · Discover its destinations</span>
      </div>

      <div className="grid items-stretch gap-5 xl:grid-cols-[1.08fr_.92fr]">
        <section className="as-discovery-panel min-w-0 border border-[#d8cbb2] bg-[#fffdf8] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#e7dece] pb-3">
            <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a742f]">01 / Explore the country</p><h3 className="mt-1 font-serif text-2xl">The national story</h3></div>
            <Compass className="h-6 w-6 text-[#a77d31]" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {chapters.slice(0, 6).map((chapter, index) => {
              const Icon = chapter.icon;
              return <button key={chapter.id} type="button" onClick={() => selectChapter(chapter.id)} className="as-explore-card group relative flex min-h-[122px] items-end overflow-hidden bg-[#152016] text-left sm:min-h-[145px]" aria-label={'Explore ' + chapter.title}>
                {imageForChapter(chapter.id, index) && <img src={imageForChapter(chapter.id, index)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080e09]/95 via-[#080e09]/30 to-transparent" />
                <div className="relative z-10 w-full p-3">
                  <Icon className="mb-2 h-4 w-4 text-[#e7c77e]" />
                  <span className="block font-serif text-base leading-tight text-white sm:text-lg">{chapter.title}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[.12em] text-[#f0d58f]">Explore <ArrowUpRight className="h-3 w-3" /></span>
                </div>
              </button>;
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link to="/countries/kenya/business" className="flex items-center justify-between border border-[#e3d7c1] bg-[#f5efe3] px-3 py-3 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#68501f] hover:border-[#b68b3b]">Business & opportunity <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            <button type="button" onClick={() => selectChapter('film-video-experience')} className="flex items-center justify-between border border-[#e3d7c1] bg-[#f5efe3] px-3 py-3 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#68501f] hover:border-[#b68b3b]">Kenya on screen <Film className="h-3.5 w-3.5" /></button>
          </div>
        </section>

        <section className="as-destinations-panel min-w-0 border border-[#d8cbb2] bg-[#fffdf8] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#e7dece] pb-3">
            <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a742f]">02 / Featured destinations</p><h3 className="mt-1 font-serif text-2xl">Places to experience</h3></div>
            <Link to="/countries/kenya/places" className="text-[10px] font-extrabold uppercase tracking-wider text-[#795b23] underline">All places</Link>
          </div>
          <div className="as-featured-destination group relative block min-h-[210px] overflow-hidden bg-[#101810] sm:min-h-[250px]">
            <img src={films[0]?.thumbnail_url || KENYA_IMAGES.mara} alt={films[0]?.title || "Maasai Mara landscape"} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080d08]/90 via-[#080d08]/15 to-black/5" />
            {films[0]?.video_url ? <a href={films[0].video_url} target="_blank" rel="noopener noreferrer" aria-label="Watch the featured Kenya destination film" className="absolute inset-0 flex items-center justify-center text-white"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/75 bg-black/35 backdrop-blur-sm"><PlayCircle className="h-8 w-8" /></span></a> : <Link to="/stories" aria-label="Explore Kenya films" className="absolute inset-0 flex items-center justify-center text-white"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/75 bg-black/35 backdrop-blur-sm"><PlayCircle className="h-8 w-8" /></span></Link>}
            <div className="absolute bottom-0 left-0 p-5 text-white sm:p-6"><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#efd18a]">{films[0] ? "Featured Kenya film" : "Featured destination"}</p><h4 className="mt-1 font-serif text-3xl sm:text-4xl">{films[0]?.title || "Maasai Mara"}</h4><Link to="/countries/kenya/places" className="mt-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white">Explore destination <ArrowRight className="h-3.5 w-3.5" /></Link></div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { name: 'Amboseli', image: KENYA_IMAGES.amboseli, note: 'Kilimanjaro views' },
              { name: 'Lamu', image: KENYA_IMAGES.lamu, note: 'Swahili coast' },
              { name: 'Nairobi', image: KENYA_IMAGES.nairobi, note: 'Capital city' },
            ].map(place => <Link key={place.name} to="/countries/kenya/places" className="group min-w-0">
              <div className="relative aspect-[1.35/1] overflow-hidden bg-[#172016]"><img src={place.image} alt={place.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
              <span className="mt-2 block font-serif text-base leading-tight text-[#25291f]">{place.name}</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-wide text-[#8b7650]">{place.note}</span>
            </Link>)}
          </div>
        </section>
      </div>

      {activeChapter === 'overview' ? null : <section className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-white p-5 sm:p-8" aria-live="polite">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a742f]">{country.name} · country chapter</p><h3 className="mt-2 font-serif text-3xl">{activeChapter === 'film-video-experience' ? 'Kenya, experienced on screen.' : active?.title}</h3></div>
          <button type="button" onClick={() => selectChapter('overview')} aria-label="Close chapter" className="rounded-full border border-[#e3d7c1] p-2 text-[#70551f] hover:bg-[#f5efe3]"><X className="h-4 w-4" /></button>
        </div>
        {activeChapter === 'film-video-experience' ? <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredFilms.length ? featuredFilms.map((film, index) => <a key={film.video_url} href={film.video_url} target="_blank" rel="noopener noreferrer" className="group overflow-hidden border border-[#e5dccb]">
            <div className="relative aspect-video bg-[#101810]">{film.thumbnail_url && <img src={film.thumbnail_url} alt={film.title || 'Kenya film'} className="h-full w-full object-cover" />}<span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white"><PlayCircle className="h-10 w-10" /></span></div>
            <div className="p-3"><p className="text-[9px] font-bold uppercase tracking-wider text-[#9a742f]">Kenya film {index + 1}</p><p className="mt-1 font-serif text-lg">{film.title || 'Watch Kenya'}</p></div>
          </a>) : <div className="col-span-full border border-dashed border-[#d8cbb2] bg-[#faf7f0] p-7 text-sm text-[#68675c]">Kenya destination films will appear here when approved video links and thumbnails are published in the country collection.</div>}
        </div> : <>
          <p className="mt-4 max-w-4xl text-sm leading-[1.9] text-[#68675c]">{active?.summary}</p>
          {getPublishedBody(active?.content).map((paragraph, index) => <p key={index} className="mt-4 max-w-4xl text-sm leading-[1.9] text-[#68675c]">{paragraph}</p>)}
          <div className="mt-5 flex flex-wrap gap-3">{active?.links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 border border-[#d7c49d] bg-[#fbf8f1] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#70551f]">{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div>
        </>}
      </section>}

      <section className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
        <div className="relative min-h-[250px] overflow-hidden bg-[#101810]">
          <img src={KENYA_IMAGES.coast} alt="Kenya's Indian Ocean coast" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09120c]/90 via-[#09120c]/55 to-transparent" />
          <div className="relative z-10 max-w-2xl p-6 text-white sm:p-9">
            <p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#efd18a]">03 / Kenya in motion</p>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl">See the country unfold.</h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">A moving-image window into Kenya’s landscapes, wildlife, communities, culture and journeys.</p>
            <button type="button" onClick={() => setShowFilm(value => !value)} className="mt-5 inline-flex items-center gap-2 bg-[#c49a45] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#171b14]"><PlayCircle className="h-4 w-4" /> {showFilm ? 'Close film window' : 'View Kenya films'}</button>
          </div>
        </div>
        <div className="flex flex-col justify-between border border-[#d8cbb2] bg-[#eee5d2] p-6 sm:p-7">
          <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#8f6b2b]">04 / The wider story</p><Sparkles className="mt-4 h-7 w-7 text-[#9b742f]" /><h3 className="mt-3 font-serif text-2xl">A country. Many dimensions.</h3><p className="mt-3 text-sm leading-relaxed text-[#625b4b]">Kenya’s story includes its living planet, people and civilisations, heritage, human achievement, discovery, enterprise and global connections.</p></div>
          <Link to="/africa-spectacle" className="mt-6 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#70551f] underline">The Africa Spectacle platform <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        </div>
      </section>
      {showFilm && <section className="mt-4 border border-[#d8cbb2] bg-[#101810] p-5 text-white sm:p-7"><div className="flex items-center justify-between gap-4"><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#efd18a]">Kenya on screen</p><h3 className="mt-2 font-serif text-2xl">Films & visual stories</h3></div><button type="button" onClick={() => setShowFilm(false)} aria-label="Close film window" className="rounded-full border border-white/20 p-2"><X className="h-4 w-4" /></button></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{featuredFilms.length ? featuredFilms.map((film, index) => <a key={film.video_url} href={film.video_url} target="_blank" rel="noopener noreferrer" className="overflow-hidden border border-white/15"><div className="aspect-video bg-black">{film.thumbnail_url && <img src={film.thumbnail_url} alt={film.title || 'Kenya film'} className="h-full w-full object-cover" />}</div><p className="p-3 text-sm font-semibold">{film.title || 'Watch film ' + (index + 1)}</p></a>) : <Link to="/stories" className="col-span-full border border-white/20 p-5 text-sm text-white/80 hover:border-[#c49a45]">Explore the AFRICA SPECTACLE film and visual stories collection <ArrowUpRight className="inline h-4 w-4" /></Link>}</div></section>}

      {isKenyaProfile && <section className="relative mt-8 overflow-hidden bg-[#101810] text-white">
        <img src={KENYA_IMAGES.mara} alt="Kenyan savannah landscape" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08100a]/95 via-[#08100a]/80 to-[#08100a]/35" />
        <div className="relative z-10 grid gap-6 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#efd18a]">23–25 July 2027 · Inaugural national edition</p><h3 className="mt-2 font-serif text-3xl sm:text-4xl">THE KENYA EXPERIENCE 2027</h3><p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">The inaugural edition brings the world to witness Kenya. It is a dedicated event chapter within the country’s permanent national story.</p></div>
          <Link to="/editions/kenya-2027" className="inline-flex items-center justify-center gap-2 bg-[#c49a45] px-6 py-4 text-[10px] font-extrabold uppercase tracking-wider text-[#171b14]">Enter the Kenya Experience <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>}

      <section id="plan-your-visit" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#9a742f]">05 / Plan your visit</p><h3 className="mt-2 font-serif text-3xl">Make your Kenya journey real.</h3></div><span className="text-xs text-[#807866]">External travel providers · independent services</span></div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/countries/kenya/travel" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-4 hover:border-[#b68b3b]"><MapPin className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Travel information</strong><small className="text-xs text-[#766f61]">Entry, transport and practical details</small></span></Link>
          <a href="https://www.booking.com/country/ke.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-4 hover:border-[#b68b3b]"><Building2 className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Accommodation</strong><small className="text-xs text-[#766f61]">Search places to stay</small></span></a>
          <a href="https://www.safaribookings.com/kenya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-4 hover:border-[#b68b3b]"><Compass className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Safari journeys</strong><small className="text-xs text-[#766f61]">Explore safari options</small></span></a>
          <a href="https://www.google.com/travel/flights" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-4 hover:border-[#b68b3b]"><Globe2 className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Find flights</strong><small className="text-xs text-[#766f61]">Compare air journeys</small></span></a>
        </div>
      </section>
    </section>

    {activeChapter !== 'overview' && <div className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"><button type="button" onClick={() => selectChapter('overview')} className="inline-flex items-center gap-2 border border-[#c49a45] bg-[#101810] px-5 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#efd18a] shadow-xl">Return to country overview <X className="h-3.5 w-3.5" /></button></div>}
  </main>;
}
