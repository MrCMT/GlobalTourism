import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, ArrowUpRight, BookOpen, Building2, Compass, Film, Globe2,
  Landmark, Leaf, MapPin, PlayCircle, Sparkles, Users, X, Plane,
  Facebook, Instagram, Linkedin, Youtube, ExternalLink,
} from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useOrganisationProfile } from '../hooks/useOrganisationProfile';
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
  { id: 'places-journeys', icon: MapPin, title: 'Destinations & Journeys', summary: 'Landscapes, national parks, coast, cities and visitor journeys.', links: [{ label: 'Explore destinations', to: '/countries/kenya/places' }, { label: 'Explore experiences', to: '/countries/kenya/experiences' }, { label: 'Travel planner', to: '/countries/kenya/plan' }, { label: 'Travel information', to: '/countries/kenya/travel' }] },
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
  amboseli: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=84',
  lamu: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=84',
  nairobi: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=84',
  people: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=82',
  coast: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=82',
  culture: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=82',
  city: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=82',
};
const SOCIAL_LINKS = [
  { name: 'Facebook', key: 'facebook', href: 'https://www.facebook.com/africaspectacle/', color: '#1877F2', icon: Facebook },
  { name: 'Instagram', key: 'instagram', href: 'https://www.instagram.com/africaspectacle/', color: '#D62976', icon: Instagram },
  { name: 'TikTok', key: 'tiktok', href: 'https://www.tiktok.com/@africaspectacle', color: '#111111', mark: '♪' },
  { name: 'LinkedIn', key: 'linkedin', href: 'https://www.linkedin.com/company/africaspectacle/', color: '#0A66C2', icon: Linkedin },
  { name: 'X', key: 'x', href: 'https://x.com/africaspectacle', color: '#111111', mark: '𝕏' },
  { name: 'YouTube', key: 'youtube', href: 'https://www.youtube.com/@africaspectacle', color: '#FF0033', icon: Youtube },
  { name: 'Threads', key: 'threads', href: 'https://www.threads.com/@africaspectacle', color: '#171717', mark: '@' },
  { name: 'Pinterest', key: 'pinterest', href: 'https://www.pinterest.com/africaspectacle/', color: '#BD081C', mark: 'P' },
];
const DESTINATIONS = [
  {
    id: 'mara', name: 'Maasai Mara', image: KENYA_IMAGES.mara, eyebrow: 'Wildlife · Conservancies · Migration',
    intro: 'The Maasai Mara is part of the greater Mara–Serengeti ecosystem: open grasslands, riverine woodland and a living wildlife system that crosses an international boundary. It is a destination for considered wildlife travel, guided by season, habitat and conservation practice.',
    detail: 'The Mara experience is shaped by the reserve and surrounding conservancies. Private conservancies can offer a more limited-vehicle setting and distinct community conservation models; access rules, activities and vehicle limits differ by location. The annual wildebeest movement is seasonal, but its precise location and river crossings cannot be guaranteed on fixed dates.',
    stay: 'Accommodation ranges from established safari lodges and luxury tented camps to smaller conservancy camps and community-linked stays. Choose by location, conservation model, access rules, transfer time and the style of guiding—not by the word “luxury” alone.',
    explore: 'Plan around wildlife viewing, guided game drives and the landscape itself. Confirm park or conservancy fees, flight or road transfers, camp location, vehicle policy and what is included before booking.',
    booking: 'https://www.safaribookings.com/tours/kenya',
    accommodation: 'https://www.booking.com/searchresults.html?ss=Maasai%20Mara%2C%20Kenya',
    official: 'https://www.kws.go.ke/',
  },
  {
    id: 'amboseli', name: 'Amboseli', image: KENYA_IMAGES.amboseli, eyebrow: 'Elephants · Kilimanjaro · Wetlands',
    intro: 'Amboseli is defined by wide plains, seasonal wetlands and large elephant herds, with Mount Kilimanjaro forming a striking backdrop when conditions are clear. The park’s ecological value extends beyond its most recognisable views.',
    detail: 'The wider Amboseli ecosystem includes dispersal areas and community lands beyond the national park boundary. Responsible itineraries recognise wildlife movement across this wider landscape and respect the role of neighbouring communities.',
    stay: 'Visitors can choose from safari lodges, tented camps, smaller camps and public or private accommodation options in the wider area. Compare distance to park gates, transfer arrangements, meal plans, guiding standards and conservation contributions.',
    explore: 'Game drives are the principal visitor activity. Wetland and birdlife viewing, landscape photography and carefully arranged cultural visits can add context. Cultural encounters should be arranged with community consent and fair local benefit.',
    booking: 'https://www.safaribookings.com/kenya',
    accommodation: 'https://www.booking.com/city/ke/amboseli.html',
    official: 'https://kws.go.ke/park/amboseli-national-park/',
  },
  {
    id: 'lamu', name: 'Lamu', image: KENYA_IMAGES.lamu, eyebrow: 'Swahili heritage · Island life · Indian Ocean',
    intro: 'Lamu is an Indian Ocean archipelago whose identity is shaped by Swahili culture, maritime exchange, coral-stone architecture and a distinctive island rhythm. Lamu Old Town is a UNESCO World Heritage Site; its living streets, carved doors, courtyards and waterfront form an unusually coherent historic urban landscape.',
    detail: 'The experience extends from Lamu Old Town to Shela, the dunes, neighbouring islands and the channels between them. Explore on foot and by boat, with local guides who can interpret the town’s history, religious life, architecture and maritime traditions. Dress respectfully, ask before photographing people and observe local customs, particularly around religious spaces.',
    stay: 'Accommodation includes restored Swahili townhouses and guesthouses in the Old Town, boutique hotels and villas around Shela, and more secluded beach and eco-lodge stays elsewhere in the archipelago. Select a property by its island location, boat transfers, access to the beach, privacy, accessibility and the experience you want. Confirm transfer arrangements before arrival.',
    explore: 'Allow time for Old Town walks, dhow sailing with an authorised crew, the waterfront and markets, local food, and quieter time on the islands. The pace is intentionally different from a conventional resort itinerary; plan transfers and activities with local operators.',
    booking: 'https://www.booking.com/city/ke/lamu.html',
    accommodation: 'https://www.booking.com/accommodation/region/ke/lamu.html',
    official: 'https://magicalkenya.com/',
  },
  {
    id: 'nairobi', name: 'Nairobi', image: KENYA_IMAGES.nairobi, eyebrow: 'Capital city · Culture · Conservation · Enterprise',
    intro: 'Nairobi is Kenya’s capital and a regional centre for business, diplomacy, culture and creative production. It combines a major urban economy with green spaces and a national park on the city’s edge.',
    detail: 'The city is best understood through its distinct districts and experiences: museums and galleries, contemporary food and design, markets, performance spaces, business districts and conservation landscapes. Travel times vary significantly with traffic; build realistic transfers into the day.',
    stay: 'Accommodation spans international business hotels, boutique properties, serviced apartments and smaller design-led stays. Choose by proximity to your meetings or planned experiences, airport transfer requirements, security arrangements and the services you need.',
    explore: 'Combine a city itinerary with a considered visit to Nairobi National Park, museums, galleries, restaurants and local creative businesses. Use licensed guides and current official visitor information for protected areas.',
    booking: 'https://www.booking.com/city/ke/nairobi.html',
    accommodation: 'https://www.booking.com/city/ke/nairobi.html',
    official: 'https://magicalkenya.com/',
  },
];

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

export function CountryProfilePage() {
  const { countrySlug = '' } = useParams();
  const countryQuery = useAfricanCountry(countrySlug);
  const country = countryQuery.data;
  const profile = usePublishedCountryProfile(country?.code);
  const sections = usePublishedCountrySections(country?.code);
  const [activeChapter, setActiveChapter] = useState('overview');
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [showFilm, setShowFilm] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const { data: organisation } = useOrganisationProfile();
  const socialUrls = organisation?.social_links ?? {};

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
  if (!isKenya) {
    const publishedProfile = profile.data;
    const publishedStory = story.data;
    const countryIntroduction = publishedProfile?.introduction ?? publishedStory?.introduction ?? 'Explore this country’s published stories, people, living planet, destinations and opportunities.';
    return <main className="min-h-screen bg-[#f6f0e4] px-4 py-8 text-[#1c241b] sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">AFRICA SPECTACLE · COUNTRY PROFILE · {country.code}</p>
        <h1 className="mt-3 font-serif text-5xl">{publishedProfile?.title || country.name}</h1>
        {publishedProfile?.tagline && <p className="mt-3 text-sm font-bold uppercase tracking-wider text-[#98702c]">{publishedProfile.tagline}</p>}
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#68675c]">{countryIntroduction}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map(chapter => {
            const Icon = chapter.icon;
            return <article key={chapter.id} className="border border-[#d8cbb2] bg-white p-5">
              <Icon className="h-6 w-6 text-[#98702c]" />
              <h2 className="mt-3 font-serif text-2xl">{chapter.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#68675c]">{chapter.summary}</p>
              <div className="mt-4 flex flex-wrap gap-3">{chapter.links.map(link => <Link key={link.to} to={link.to} className="text-xs font-bold text-[#76571f] underline">{link.label}</Link>)}</div>
            </article>;
          })}
        </div>
        <Link to="/countries" className="mt-8 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#76571f] underline">All African countries <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </main>;
  }



  const profileData = profile.data;
  const storyData = story.data;
  const countryIntroduction = profileData?.introduction ?? storyData?.introduction ?? 'From the Great Rift Valley to the Indian Ocean, Kenya brings together extraordinary landscapes, wildlife, living cultures, vibrant cities and a spirit of enterprise. This is the permanent story of the country — distinct from the Kenya Experience 2027 national edition.';
  const introduction = countryIntroduction;
  const films = getCountryFilms(publishedSections.find(section => section.section_key === 'film-video-experience')?.content);
  const active = chapters.find(chapter => chapter.id === activeChapter);
  const destination = DESTINATIONS.find(item => item.id === selectedDestination);
  const selectChapter = (id: string) => setActiveChapter(id);
  const sharePage = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: 'AFRICA SPECTACLE · Kenya', text: 'Explore Kenya with AFRICA SPECTACLE.', url });
      else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
      else return setShareStatus('Sharing is unavailable in this browser.');
      setShareStatus('Page link ready to share.');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setShareStatus('Sharing is unavailable in this browser.');
    }
    window.setTimeout(() => setShareStatus(''), 2500);
  };

  return <main className="as-country-page min-h-screen bg-[#f6f0e4] text-[#1c241b]">
    <div className="mx-auto grid w-full max-w-[1600px] gap-5 px-3 py-5 sm:px-5 lg:grid-cols-[218px_minmax(0,1fr)] lg:gap-7 lg:px-8 lg:py-7">
      <aside className="as-country-hanging-nav lg:sticky lg:top-28 lg:h-fit">
        <div className="border border-[#c9b98f] bg-[#101810] p-4 text-white shadow-[0_12px_32px_rgba(20,24,15,.16)]">
          <Link to="/countries" className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#e5c579] hover:text-white"><ArrowUpRight className="h-3.5 w-3.5" /> All countries</Link>
          <p className="border-b border-white/15 pb-3 font-serif text-xl">Explore Kenya</p>
          <nav aria-label="Kenya country navigation" className="mt-2 flex flex-col">
            {[
              ['#explore-country', 'Explore the Country'],
              ['#featured-destinations', 'Featured Destinations'],
              ['#kenya-experiences-2027', 'Three Kenya Experiences 2027'],
              ['#plan-your-travel', 'Plan Your Travel'],
              ['#kenya-at-a-glance', 'Kenya at a Glance'],
              ['#social-media', 'Social Media'],
            ].map(([href, label]) => <a key={href} href={href} className="border-b border-white/10 px-1 py-3 text-[11px] font-semibold tracking-wide text-white/75 transition hover:pl-2 hover:text-[#efd18a]">{label}</a>)}
          </nav>
          <div className="mt-4 border-t border-white/15 pt-4">
            <p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#d9bd78]">The national edition</p>
            <Link to="/editions/kenya-2027" className="mt-2 block font-serif text-lg leading-tight text-white hover:text-[#efd18a]">THE KENYA EXPERIENCE 2027</Link>
            <p className="mt-2 text-[10px] leading-relaxed text-white/55">23–25 July 2027</p>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <section id="explore-country" className="scroll-mt-28">
          <div className="mb-4 grid gap-3 border-b border-[#d8cbb2] pb-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="min-w-0">
              <h1 className="font-serif text-[30px] leading-[1.08] tracking-[-.025em] text-[#182117] sm:text-[34px]"><span className="border-b-2 border-[#c49a45] pb-0.5">Explore</span> the Country</h1>
              <p className="mt-2.5 max-w-3xl text-[13px] leading-[1.65] text-[#68675c]">{introduction}</p>
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <div className="flex h-12 items-center gap-2.5" aria-label="Kenya national map and flag">
                <svg viewBox="0 0 100 112" role="img" aria-label="Outline map of Kenya" className="h-11 w-10 shrink-0 drop-shadow-sm">
                  <path d="M22 4 39 8 51 4 63 13 78 17 75 31 87 42 80 54 84 68 72 79 67 96 54 104 42 95 29 99 22 86 11 79 16 64 8 53 15 41 11 29Z" fill="#d1ad63" stroke="#8b6c32" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
                <div className="relative h-7 w-10 overflow-hidden rounded-[2px] border border-black/15 shadow-sm" aria-label="Flag of Kenya">
                  <div className="absolute inset-x-0 top-0 h-[30%] bg-black"/>
                  <div className="absolute inset-x-0 top-[35%] h-[30%] bg-[#bb1828]"/>
                  <div className="absolute inset-x-0 bottom-0 h-[30%] bg-[#006b3f]"/>
                  <div className="absolute inset-x-0 top-[30%] h-[5%] bg-white"/>
                  <div className="absolute inset-x-0 top-[65%] h-[5%] bg-white"/>
                  <svg viewBox="0 0 40 28" className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <path d="M20 5 C14 8 14 20 20 23 C26 20 26 8 20 5Z" fill="#fff" stroke="#111" strokeWidth="1.2"/>
                    <path d="M20 6 20 22" stroke="#bb1828" strokeWidth="1.4"/>
                  </svg>
                </div>
              </div>
              <Link to="/countries" className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#b18b43] pb-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#76571f] transition hover:text-[#182117]">All Africa <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              { id: 'living-planet', title: 'Living Planet', image: KENYA_IMAGES.hero },
              { id: 'people-civilisations', title: 'People & Civilisations', image: KENYA_IMAGES.people },
              { id: 'culture-creativity', title: 'Culture & Heritage', image: KENYA_IMAGES.culture },
              { id: 'places-journeys', title: 'Destinations & Journeys', image: KENYA_IMAGES.coast },
              { id: 'business-enterprise', title: 'Cities & Enterprise', image: KENYA_IMAGES.city },
              { id: 'institutions-opportunities', title: 'Institutions & Opportunity', image: KENYA_IMAGES.amboseli },
              { id: 'film-video-experience', title: 'Kenya on Screen', image: KENYA_IMAGES.mara },
              { id: 'kenya-2027', title: 'The Kenya Experience 2027', image: KENYA_IMAGES.lamu },
            ].map((item, index) => {
              const chapter = chapters.find(value => value.id === item.id);
              const Icon = chapter?.icon ?? (item.id === 'film-video-experience' ? Film : Sparkles);
              return <button key={item.id} type="button" onClick={() => item.id === 'kenya-2027' ? document.getElementById('kenya-experiences-2027')?.scrollIntoView({ behavior: 'smooth' }) : selectChapter(item.id)} className="group relative flex aspect-[1.72/1] min-w-0 items-end overflow-hidden border border-[#c9b98f] bg-[#101810] text-left shadow-sm" aria-label={item.title}>
                <img src={item.image} alt="" loading={index > 3 ? 'lazy' : 'eager'} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080e09]/95 via-[#080e09]/25 to-transparent" />
                <div className="relative z-10 w-full p-3 sm:p-4">
                  <Icon className="mb-2 h-4 w-4 text-[#e7c77e]" />
                  <span className="block font-serif text-base leading-tight text-white sm:text-lg">{item.title}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#f0d58f]"><span className="border-b border-[#c49a45] pb-0.5">Explore</span><ArrowUpRight className="h-3 w-3" /></span>
                </div>
              </button>;
            })}
          </div>
        </section>

        {activeChapter !== 'overview' && <section className="mt-6 border border-[#d8cbb2] bg-white p-5 sm:p-7" aria-live="polite">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Kenya · country chapter</p><h2 className="mt-2 font-serif text-3xl">{activeChapter === 'film-video-experience' ? 'Kenya on Screen' : active?.title}</h2></div>
            <button type="button" onClick={() => selectChapter('overview')} aria-label="Close country chapter" className="rounded-full border border-[#e3d7c1] p-2 text-[#70551f]"><X className="h-4 w-4" /></button>
          </div>
          {activeChapter === 'film-video-experience' ? <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {films.length ? films.slice(0, 4).map((film, index) => <a key={film.video_url} href={film.video_url} target="_blank" rel="noopener noreferrer" className="overflow-hidden border border-[#e5dccb]"><div className="relative aspect-video bg-[#101810]">{film.thumbnail_url && <img src={film.thumbnail_url} alt={film.title || 'Kenya film'} className="h-full w-full object-cover" />}<span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white"><PlayCircle className="h-10 w-10" /></span></div><div className="p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-[#9a742f]">Kenya film {index + 1}</p><p className="mt-1 font-serif text-lg">{film.title || 'Watch Kenya'}</p></div></a>) : <Link to="/stories" className="col-span-full border border-dashed border-[#d8cbb2] bg-[#faf7f0] p-6 text-sm text-[#68675c]">Explore the AFRICA SPECTACLE film and visual stories collection <ArrowUpRight className="inline h-4 w-4" /></Link>}
          </div> : <><p className="mt-4 max-w-4xl text-sm leading-[1.9] text-[#68675c]">{active?.summary}</p>{getPublishedBody(active?.content).map((paragraph, index) => <p key={index} className="mt-4 max-w-4xl text-sm leading-[1.9] text-[#68675c]">{paragraph}</p>)}<div className="mt-5 flex flex-wrap gap-3">{active?.links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 border border-[#d7c49d] bg-[#fbf8f1] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#70551f]">{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div></>}
        </section>}

        <section id="featured-destinations" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-4 sm:p-5">
          <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#e7dece] pb-3"><h2 className="font-serif text-[26px] leading-tight tracking-[-.02em]">Featured Destinations</h2><Link to="/countries/kenya/places" className="text-[10px] font-extrabold uppercase tracking-wider text-[#795b23] underline">Explore all places</Link></div>
          <div className="relative min-h-[230px] overflow-hidden bg-[#101810] sm:min-h-[290px]">
            {films[0]?.video_url && /\.(mp4|webm|ogg)(\?|$)/i.test(films[0].video_url)
              ? <video className="absolute inset-0 h-full w-full object-cover" controls playsInline preload="metadata" poster={films[0].thumbnail_url || KENYA_IMAGES.mara}><source src={films[0].video_url} /></video>
              : <><img src={films[0]?.thumbnail_url || KENYA_IMAGES.mara} alt={films[0]?.title || "Maasai Mara, Kenya"} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d08]/90 via-[#080d08]/15 to-transparent" /><div className="absolute bottom-0 left-0 p-5 text-white sm:p-7"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#efd18a]">{films[0] ? 'Featured Kenya film' : 'Featured destination'}</p><h3 className="mt-1 font-serif text-3xl sm:text-4xl">{films[0]?.title || 'Maasai Mara'}</h3>{films[0]?.video_url ? <a href={films[0].video_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#f0d58f]">Watch featured film <PlayCircle className="h-4 w-4" /></a> : <button type="button" onClick={() => setSelectedDestination('mara')} className="mt-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#f0d58f]">Explore Maasai Mara <ArrowRight className="h-4 w-4" /></button>}</div></>}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {DESTINATIONS.slice(1).map(place => <button key={place.id} type="button" onClick={() => setSelectedDestination(place.id)} className="group min-w-0 overflow-hidden border border-[#e4dac8] bg-[#f7f2e8] text-left">
              <div className="relative aspect-[1.75/1] overflow-hidden bg-[#101810]"><img src={place.image} alt={place.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="p-2 sm:p-3"><span className="block font-serif text-base leading-tight sm:text-lg">{place.name}</span><span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-wide text-[#8b7650] sm:block">{place.eyebrow}</span><span className="mt-2 inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-[#76571f]">View profile <ArrowUpRight className="h-3 w-3" /></span></div>
            </button>)}
          </div>
        </section>

        {destination && <section className="mt-5 scroll-mt-28 border border-[#c9b98f] bg-white shadow-[0_18px_50px_rgba(24,30,20,.12)]" aria-live="polite">
          <div className="relative grid lg:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-[250px] bg-[#101810] lg:min-h-full"><img src={destination.image} alt={destination.name} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" /><div className="absolute bottom-0 left-0 p-6 text-white"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#efd18a]">{destination.eyebrow}</p><h2 className="mt-2 font-serif text-4xl sm:text-5xl">{destination.name}</h2></div></div>
            <div className="p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#98702c]">Destination intelligence · Kenya</p><p className="mt-3 text-sm leading-[1.85] text-[#514f45]">{destination.intro}</p></div><button type="button" onClick={() => setSelectedDestination(null)} aria-label="Close destination profile" className="shrink-0 rounded-full border border-[#e3d7c1] p-2 text-[#70551f]"><X className="h-4 w-4" /></button></div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <article className="border-l-2 border-[#c49a45] pl-4"><h3 className="font-serif text-xl">Landscape & context</h3><p className="mt-2 text-sm leading-relaxed text-[#68675c]">{destination.detail}</p></article>
                <article className="border-l-2 border-[#c49a45] pl-4"><h3 className="font-serif text-xl">Accommodation</h3><p className="mt-2 text-sm leading-relaxed text-[#68675c]">{destination.stay}</p></article>
                <article className="border-l-2 border-[#c49a45] pl-4 sm:col-span-2"><h3 className="font-serif text-xl">The experience</h3><p className="mt-2 text-sm leading-relaxed text-[#68675c]">{destination.explore}</p></article>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#e7dece] pt-5">
                <a href={destination.accommodation} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#c49a45] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#171b14]">Find accommodation <ExternalLink className="h-3.5 w-3.5" /></a>
                <a href={destination.booking} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#bda979] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#5d471d]">Explore safari & tours <ExternalLink className="h-3.5 w-3.5" /></a>
                <a href={destination.official} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#d8cbb2] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#5d471d]">Official destination information <ExternalLink className="h-3.5 w-3.5" /></a>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#807866]">Bookings are completed on independent provider websites. Availability, rates, inclusions and terms are set by each provider and should be confirmed before purchase.</p>
            </div>
          </div>
        </section>}

        <section id="kenya-experiences-2027" className="mt-8 scroll-mt-28">
          <div className="mb-4"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">23–25 July 2027 · Inaugural national edition</p><h2 className="mt-1 font-serif text-3xl sm:text-4xl">Three Kenya Experiences 2027</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68675c]">Three connected ways to encounter Kenya: the flagship gathering, the Mara landscape and the country-wide story.</p></div>
          <div className="grid gap-3 md:grid-cols-3">
            <article className="relative min-h-[270px] overflow-hidden bg-[#101810] text-white"><img src={KENYA_IMAGES.city} alt="Nairobi city" className="absolute inset-0 h-full w-full object-cover opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-[#08100a] via-[#08100a]/55 to-transparent" /><div className="relative flex h-full min-h-[270px] flex-col justify-end p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#efd18a]">01 · Nairobi</p><h3 className="mt-2 font-serif text-2xl">The Flagship Experience</h3><p className="mt-2 text-sm leading-relaxed text-white/80">A national gathering centred on Kenya’s people, creativity, enterprise and global invitation. The specific venue and programme details remain subject to formal confirmation.</p><Link to="/editions/kenya-2027" className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#f0d58f]">Explore the edition <ArrowRight className="h-3.5 w-3.5" /></Link></div></article>
            <article className="relative min-h-[270px] overflow-hidden bg-[#101810] text-white"><img src={KENYA_IMAGES.mara} alt="Maasai Mara landscape" className="absolute inset-0 h-full w-full object-cover opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-[#08100a] via-[#08100a]/55 to-transparent" /><div className="relative flex h-full min-h-[270px] flex-col justify-end p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#efd18a]">02 · Maasai Mara</p><h3 className="mt-2 font-serif text-2xl">The Migration Experience</h3><p className="mt-2 text-sm leading-relaxed text-white/80">A conservation-led opportunity to witness the Mara ecosystem with authorised operators. Wildlife movement and river crossings cannot be guaranteed on fixed dates.</p><button type="button" onClick={() => setSelectedDestination('mara')} className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#f0d58f]">Explore the Mara <ArrowRight className="h-3.5 w-3.5" /></button></div></article>
            <article className="relative min-h-[270px] overflow-hidden bg-[#101810] text-white"><img src={KENYA_IMAGES.people} alt="Kenyan people and culture" className="absolute inset-0 h-full w-full object-cover opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-[#08100a] via-[#08100a]/55 to-transparent" /><div className="relative flex h-full min-h-[270px] flex-col justify-end p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#efd18a]">03 · Across Kenya</p><h3 className="mt-2 font-serif text-2xl">The National Experience</h3><p className="mt-2 text-sm leading-relaxed text-white/80">County and community participation brings the country’s cultures, places, local enterprise and living traditions into one national story.</p><Link to="/countries" className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#f0d58f]">Explore the countries <ArrowRight className="h-3.5 w-3.5" /></Link></div></article>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-[#c9b98f] bg-[#101810] px-5 py-4 text-white"><span className="font-serif text-xl">THE KENYA EXPERIENCE · 23–25 JULY 2027</span><Link to="/editions/kenya-2027" className="inline-flex items-center gap-2 bg-[#c49a45] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#171b14]">Full 2027 programme <ArrowUpRight className="h-4 w-4" /></Link></div>
        </section>

        <section className="mt-8 grid gap-4 xl:grid-cols-2">
          <article id="plan-your-travel" className="scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-5 sm:p-6">
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Travel arrangements</p><h2 className="mt-1 font-serif text-3xl">Plan Your Travel</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">Practical routes and independent booking services for planning a journey to and within Kenya.</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <a href="https://www.booking.com/country/ke.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-3 hover:border-[#b68b3b]"><Building2 className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Accommodation</strong><small className="text-xs text-[#766f61]">Search stays across Kenya</small></span><ExternalLink className="ml-auto h-3.5 w-3.5" /></a>
              <a href="https://www.safaribookings.com/kenya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-3 hover:border-[#b68b3b]"><Compass className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Safari journeys</strong><small className="text-xs text-[#766f61]">Compare safari itineraries</small></span><ExternalLink className="ml-auto h-3.5 w-3.5" /></a>
              <a href="https://www.google.com/travel/flights" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-3 hover:border-[#b68b3b]"><Plane className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Flights</strong><small className="text-xs text-[#766f61]">Compare air routes</small></span><ExternalLink className="ml-auto h-3.5 w-3.5" /></a>
              <a href="https://mfa.go.ke/travel-to-kenya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-[#e4dac8] bg-[#f8f4eb] p-3 hover:border-[#b68b3b]"><Globe2 className="h-5 w-5 text-[#9a742f]" /><span><strong className="block text-sm">Travel guidance</strong><small className="text-xs text-[#766f61]">Official Kenya travel information</small></span><ExternalLink className="ml-auto h-3.5 w-3.5" /></a>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-[#807866]">Booking services are independent third parties. Check current availability, cancellation terms, travel requirements and operator credentials directly before making arrangements.</p>
          </article>
          <article id="kenya-at-a-glance" className="relative scroll-mt-28 overflow-hidden border border-[#c9b98f] bg-[#101810] p-5 text-white sm:p-6">
            <div className="pointer-events-none absolute -right-8 -top-8 w-44 opacity-[.09]"><img src="/africa-spectacle-golden-emblem.svg" alt="" /></div>
            <div className="relative z-10 flex items-center gap-4 border-b border-white/15 pb-4"><img src="/africa-spectacle-golden-emblem.svg" alt="AFRICA SPECTACLE" className="h-16 w-16 object-contain" /><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#efd18a]">AFRICA SPECTACLE · COUNTRY PROFILE</p><h2 className="mt-1 font-serif text-3xl">Kenya at a Glance</h2></div></div>
            <p className="relative z-10 mt-4 text-sm leading-relaxed text-white/75">A country in East Africa, extending from the Indian Ocean coast through the Great Rift Valley to highland forests, lakes, savannahs and arid northern landscapes.</p>
            <div className="relative z-10 mt-5 grid grid-cols-2 gap-3">
              {[['Capital','Nairobi'],['Region','East Africa'],['Currency','Kenyan Shilling (KES)'],['Time zone','East Africa Time (UTC+3)'],['Languages','Kiswahili and English'],['Coastline','Indian Ocean']].map(([label, value]) => <div key={label} className="border border-white/15 bg-white/[.045] p-3"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#d8bd7b]">{label}</p><p className="mt-1 font-serif text-lg">{value}</p></div>)}
            </div>
            <Link to="/countries/kenya/places" className="relative z-10 mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#efd18a] underline">Explore Kenya’s places <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </article>
        </section>

        <section id="social-media" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Stay connected</p><h2 className="mt-1 font-serif text-3xl">Social Media</h2><p className="mt-2 text-sm text-[#68675c]">Follow AFRICA SPECTACLE for country stories, films and announcements.</p></div><button type="button" onClick={sharePage} className="inline-flex items-center gap-2 border border-[#bda979] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-[#5d471d]">Share this page <ArrowUpRight className="h-3.5 w-3.5" /></button></div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
            {SOCIAL_LINKS.map(({ name, key, href, color, icon: Icon, mark }) => <a key={name} href={socialUrls[key] || href} target="_blank" rel="noopener noreferrer" aria-label={'AFRICA SPECTACLE on ' + name} className="flex min-w-0 items-center justify-center gap-2 border border-[#e4dac8] bg-[#f8f4eb] px-2 py-3 text-xs font-bold text-[#282b22] transition hover:-translate-y-0.5 hover:border-[#b68b3b]"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ background: color }}>{Icon ? <Icon className="h-4 w-4" /> : <span className="text-sm">{mark}</span>}</span><span className="truncate">{name}</span></a>)}
          </div>
          {shareStatus && <p role="status" className="mt-3 text-xs text-[#76571f]">{shareStatus}</p>}
        </section>
      </div>
    </div>
  </main>;
}
