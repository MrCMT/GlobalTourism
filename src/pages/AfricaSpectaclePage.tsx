import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Clapperboard, Compass, UsersRound, Flag, PlayCircle, Sparkles } from 'lucide-react';
import { supabase } from '../services/supabase/client';

const sections = [
  { id: 'vision', number: '01', title: 'The Vision', intro: 'An African-founded platform with a global horizon.', body: 'AFRICA SPECTACLE is an African-founded global platform and recurring international occasion. Its inaugural chapter opens in Kenya in 2027. From 2028, the intended programme is two editions each year in two different African nations, approximately six months apart. Each edition brings the world into closer encounter with Africa’s extraordinary natural wonders, people, cultures, destinations, creativity and human achievement. Beyond each live gathering, the host nation’s story continues through films, immersive storytelling and country explorations while the next chapter is prepared.' },
  { id: 'editions', number: '02', title: 'The Editions', intro: 'Two editions. Two nations. One continuous African story.', body: 'The inaugural 2027 edition establishes Kenya as the founding home. From 2028, the ambition is to stage two editions each year in two different African nations, approximately six months apart. Each edition gives a host nation a distinct moment of international attention and participation.' },
  { id: 'hosts', number: '03', title: 'Host Nations', intro: 'Every host nation brings a world of its own to the stage.', body: 'Host nations are presented with transparent status and a clear distinction between proposed concepts, active engagement and formally confirmed editions. A country is never represented as a confirmed host without an authorised agreement.' },
  { id: 'spotlight', number: '04', title: 'The Global Spotlight', intro: 'A country’s story should not end when its gathering does.', body: 'The 30-Minute Global Spotlight is the recurring editorial doorway into each host nation: a concise, cinematic introduction designed to lead audiences into deeper documentaries, regional explorations and stories of people, nature, culture, innovation and place. Episodes will be published when researched, produced and cleared for release.' },
  { id: 'explore', number: '05', title: 'Explore Africa', intro: 'A continent of extraordinary worlds.', body: 'Explore Africa through connected stories of landscapes and biodiversity, heritage and contemporary culture, cities and communities, science and enterprise, journeys and discovery. Regional lenses help audiences navigate the continent without reducing its diversity to rigid boundaries or stereotypes.' },
  { id: 'legacy', number: '06', title: 'The Legacy', intro: 'The experience ends. The country’s story continues.', body: 'After each live edition, the host nation remains in the global programme through its country collection: the Global Spotlight, documentary deep-dives, regional journeys and enduring stories. The archive grows over time, preserving the substance of each host nation’s contribution.' },
  { id: 'next-chapter', number: '07', title: 'The Next Chapter', intro: 'One nation continues to be celebrated. Another prepares to be discovered.', body: 'While one host nation remains in the spotlight, work for the next edition advances through research, local relationships, institutional engagement, responsible visitor planning and production readiness. Future host announcements follow formal confirmation, not speculation.' },
];

type HostCycle = {
  id: string;
  cycle_year: number;
  edition_number: number;
  start_date: string | null;
  end_date: string | null;
  country_name: string;
  proposed_month: number;
  status: string;
  summary: string | null;
  hero_image_url: string | null;
  hero_image_alt: string | null;
  image_source: string | null;
  confirmation_reference: string | null;
  confirmed_at: string | null;
};

type StoryCollection = { id: string; country_name: string; title: string; introduction: string; hero_image_url: string | null; hero_image_alt: string | null; display_order: number };
type StoryEpisode = { id: string; collection_id: string; content_type: string; title: string; summary: string; video_url: string | null; thumbnail_url: string | null; duration_seconds: number | null; source_name: string | null; source_url: string | null; is_featured: boolean; display_order: number };

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const formatEditionDate = (start: string | null, end: string | null, year: number, month: number) => {
  if (!start) return `${MONTH_NAMES[month - 1]} ${year}`;
  const format = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return end && end !== start ? `${format(start)} – ${format(end)}` : format(start);
};

const statusLabel: Record<string, string> = {
  inaugural: 'Inaugural edition',
  proposed: 'Proposed host concept',
  in_engagement: 'Engagement in progress',
  confirmed: 'Confirmed host',
  preparing: 'In preparation',
  live: 'Live edition',
  completed: 'Completed edition',
  deferred: 'Deferred',
  cancelled: 'Cancelled',
};

function HostStatus({ status }: { status: string }) {
  return <span className="inline-flex border border-[#c6a65b]/50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.16em] text-[#e7ce91]">{statusLabel[status] ?? 'Status to be verified'}</span>;
}

export function AfricaSpectaclePage() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = 'AFRICA SPECTACLE | The World Comes to Witness Africa.';
    if (description) description.content = 'Discover AFRICA SPECTACLE: the permanent Africa-wide platform connecting African people, places, cultures, industries, achievements and opportunities with the world. Kenya is the founding home and host of the inaugural 2027 edition.';
    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, []);

  const hosts = useQuery({
    queryKey: ['africa-spectacle-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('africa_spectacle_host_cycles')
        .select('id,cycle_year,edition_number,start_date,end_date,country_name,proposed_month,status,summary,hero_image_url,hero_image_alt,image_source,confirmation_reference,confirmed_at')
        .eq('is_public', true).order('cycle_year').order('edition_number');
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const storyCollections = useQuery({
    queryKey: ['africa-spectacle-public-collections'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_collections')
        .select('id,country_name,title,introduction,hero_image_url,hero_image_alt,display_order')
        .eq('is_published', true).eq('status', 'published').order('display_order');
      if (error) throw error;
      return (data ?? []) as StoryCollection[];
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const storyEpisodes = useQuery({
    queryKey: ['africa-spectacle-public-episodes'],
    queryFn: async () => {
      const { data, error } = await supabase.from('country_story_episodes')
        .select('id,collection_id,content_type,title,summary,video_url,thumbnail_url,duration_seconds,source_name,source_url,is_featured,display_order')
        .eq('status', 'published').order('display_order');
      if (error) throw error;
      return (data ?? []) as StoryEpisode[];
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  return <article className="bg-[#f6f0e4] text-[#1c241b]">
    <nav aria-label="Africa Spectacle page sections" className="sticky top-[86px] z-40 border-b border-[#d7c18a]/25 bg-[#111a12]/95 shadow-lg shadow-black/15 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1320px] items-center justify-start gap-x-5 overflow-x-auto px-4 py-3 sm:justify-center sm:gap-x-6 sm:px-8">
        {sections.map(s => <a key={s.id} href={`#${s.id}`} className="shrink-0 whitespace-nowrap py-1 text-[9px] font-semibold uppercase tracking-[.06em] text-[#e8dfc9]/75 transition-colors hover:text-[#e4c77e] focus-visible:text-[#e4c77e] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e4c77e]">{s.title}</a>)}
      </div>
    </nav>
    <section className="relative isolate flex min-h-[590px] items-end overflow-hidden bg-[#0a120c] pt-12 text-white sm:min-h-[680px]">
      <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2400&q=90" alt="The vast landscapes and wildlife of Africa" className="absolute inset-0 -z-20 h-full w-full object-cover"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071009]/95 via-[#071009]/65 to-[#071009]/20"/>
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-16 pt-36 sm:px-10 sm:pb-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.32em] text-[#e5c579]">The permanent African platform · Founded in Kenya</p>
        <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.04] sm:text-7xl lg:text-8xl">AFRICA IS THE STORY.</h1>
        <p className="mt-7 max-w-2xl font-serif text-2xl leading-relaxed text-[#f5e7c6] sm:text-3xl">THE WORLD COMES TO WITNESS AFRICA.</p>
        <p className="mt-6 max-w-2xl text-sm leading-[1.9] text-white/75 sm:text-base">AFRICA SPECTACLE is a permanent Africa-wide platform and recurring global showcase. It brings together the continent’s natural worlds, people, cultures, destinations, knowledge, creativity, industries, achievements and opportunities — helping Africans discover more of their own continent and connecting African communities, institutions and enterprises with the wider world.</p>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[.16em] text-[#e5c579]">Founding home: Kenya · Inaugural national edition: 23–25 July 2027</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#editions" className="inline-flex items-center gap-3 bg-[#e2c16e] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#171b12]">Discover the editions <ArrowUpRight className="h-4 w-4"/></a>
          <a href="#spotlight" className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white">The Global Spotlight <ArrowUpRight className="h-4 w-4"/></a>
          <a href="#hosts" className="inline-flex items-center gap-3 border border-[#e5c579]/70 bg-[#e5c579]/10 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#f2d991]">Explore the host programme <ArrowUpRight className="h-4 w-4"/></a>
          <Link to="/host/bid" className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white">Bid to Host · National Governments <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>

    <section id="vision" className="scroll-mt-40 mx-auto grid max-w-[1320px] gap-10 px-5 py-20 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:py-28">
      <div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">01 · The Vision</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">An African platform. A global invitation.</h2></div>
      <div className="space-y-6"><p className="font-serif text-2xl leading-relaxed text-[#31392d] sm:text-3xl">A permanent African platform. A global stage for the full story of the continent.</p><p className="text-base leading-[1.9] text-[#5b5b50]">AFRICA SPECTACLE connects the many dimensions of African countries — natural phenomena and biodiversity; people, heritage and contemporary culture; destinations and visitor experiences; agriculture, manufacturing, science, technology and enterprise; institutions, capabilities, achievements and investment opportunities. It creates a shared stage for discovery, storytelling, participation and meaningful connections. It complements the work of existing governments, institutions, businesses and communities by bringing their stories and capabilities into a wider African and global conversation.</p><p className="text-base leading-[1.9] text-[#5b5b50]">The platform is designed for Africans discovering more of Africa, international audiences seeking a fuller understanding of the continent, visitors planning to experience it, and partners and investors looking to connect with credible people, organisations and opportunities. Its country information and opportunities must grow through sourced, reviewed and transparently published records — not invented claims.</p><p className="border-l-2 border-[#bd984b] pl-5 font-serif text-xl leading-relaxed text-[#5b4b2c]">THE WORLD COMES TO WITNESS AFRICA.</p></div>
    </section>

    <section id="editions" className="scroll-mt-40 bg-[#101810] px-5 py-20 text-[#f7f0df] sm:px-10 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">02 · The Editions</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end"><h2 className="font-serif text-4xl leading-tight sm:text-6xl">A living programme across the continent.</h2><p className="text-sm leading-[1.9] text-white/65">Kenya is the permanent founding home and the first national edition. From 2028, the intended programme is two editions each year in two different African nations, approximately six months apart. Each edition gives a host country a distinct global platform to present its natural and human heritage, culture, destinations, industries, capabilities and opportunities. Future editions remain subject to formal host confirmation.</p></div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="relative min-h-[330px] overflow-hidden border border-[#c9a95f]/35 bg-[#1c2b1c]">
            <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85" alt="Kenyan Maasai Mara landscape" className="absolute inset-0 h-full w-full object-cover opacity-45"/>
            <div className="relative flex min-h-[330px] flex-col justify-end p-7"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#f1d58b]">23–25 July 2027 · Founding chapter</span><h3 className="mt-3 font-serif text-4xl">THE KENYA EXPERIENCE</h3><p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">The inaugural national edition, with the Great Wildebeest Migration as its central natural phenomenon and anchor for a wider showcase of Kenya’s landscapes, people, cultures, destinations, industries and opportunities.</p><Link to="/experience" className="mt-6 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#f1d58b]">Explore Kenya 2027 <ArrowUpRight className="h-4 w-4"/></Link></div>
          </article>
          <article className="flex min-h-[330px] flex-col justify-center border border-white/15 bg-white/[.04] p-7 sm:p-9"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#e5c579]">From 2028 · Intended annual model</p><h3 className="mt-4 font-serif text-4xl">Two editions each year.</h3><p className="mt-5 text-sm leading-[1.9] text-white/70">Two different African nations, approximately six months apart. Each live gathering opens a new chapter while the previous host nation remains present through its continuing global story.</p><p className="mt-6 text-xs leading-relaxed text-white/45">The annual model is the platform’s intended programme. Future editions and host arrangements remain subject to formal confirmation.</p></article>
        </div>
      </div>
    </section>

    <section id="hosts" className="scroll-mt-40 mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">03 · Host Nations</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">Nations take the stage.</h2></div><p className="max-w-xl text-sm leading-[1.9] text-[#666457]">A growing programme of host-country stories. Proposed concepts are clearly identified and are not announcements of confirmed host agreements.</p></div>
      {hosts.isLoading ? <p className="mt-10 text-sm text-[#777366]">Loading the host programme…</p> : hosts.isError ? <p className="mt-10 border border-[#d8cdb6] p-5 text-sm text-[#625b4b]">Host programme information is temporarily unavailable.</p> : <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{hosts.data?.map(host => <article key={host.id} className="overflow-hidden border border-[#d9cfb9] bg-white">
        <div className="relative aspect-[16/10] bg-[#172018]">{host.hero_image_url && <img src={host.hero_image_url} alt={host.hero_image_alt ?? `${host.country_name} landscape`} loading="lazy" className="h-full w-full object-cover"/>}<div className="absolute left-4 top-4"><HostStatus status={host.status}/></div></div>
        <div className="p-6"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#9a7129]">{formatEditionDate(host.start_date, host.end_date, host.cycle_year, host.proposed_month)}</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-[.12em] text-[#8a7957]">Edition {host.edition_number} · {statusLabel[host.status] ?? host.status}</p><h3 className="mt-3 font-serif text-3xl">{host.country_name}</h3><p className="mt-3 min-h-16 text-sm leading-relaxed text-[#68675c]">{host.summary}</p>{host.image_source && <p className="mt-3 text-left text-[8px] tracking-wide text-[#8a877c]">Photo: {host.image_source}</p>}{host.confirmation_reference && <a href={host.confirmation_reference} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f] underline">Official host confirmation <ArrowUpRight className="h-3.5 w-3.5"/></a>}</div>
      </article>)}</div>}
    </section>

    <section id="spotlight" className="scroll-mt-40 bg-[#eae1cf] px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">04 · The Global Spotlight</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">Thirty minutes into a world of discovery.</h2><p className="mt-6 font-serif text-2xl leading-relaxed text-[#4d4a3d]">One country. One powerful introduction. A thousand stories beyond it.</p><p className="mt-5 text-sm leading-[1.9] text-[#626054]">{sections[3].body}</p></div>
        <div className="relative flex min-h-[360px] items-end overflow-hidden bg-[#101810] p-8 text-white sm:min-h-[460px] sm:p-12"><img src="https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1500&q=85" alt="A view across an African landscape" className="absolute inset-0 h-full w-full object-cover opacity-45"/><div className="absolute inset-0 bg-gradient-to-t from-[#071009] via-[#071009]/35 to-transparent"/><div className="relative"><Clapperboard className="h-8 w-8 text-[#e5c579]"/><p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e5c579]">The 15-Minute Global Spotlight</p><h3 className="mt-3 font-serif text-4xl sm:text-5xl">A nation, seen more deeply.</h3><p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">The editorial format is established. Films and episodes will appear here as they are commissioned, produced and approved for publication.</p><span className="mt-6 inline-flex items-center gap-2 border border-white/35 px-4 py-3 text-[9px] font-bold uppercase tracking-[.16em] text-white/70"><PlayCircle className="h-4 w-4"/> Editorial series · In development</span></div></div>
      </div>
      <div className="mx-auto mt-14 max-w-[1320px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-[#cbbfA8] pt-8">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#9a7129]">Published country films</p><h3 className="mt-3 font-serif text-3xl sm:text-4xl">The stories now in the spotlight.</h3></div>
          <p className="max-w-lg text-xs leading-relaxed text-[#666457]">Only episodes cleared for publication appear here. Drafts and productions remain private.</p>
        </div>
        {storyCollections.isLoading || storyEpisodes.isLoading ? <p className="mt-7 text-sm text-[#68675c]">Loading published stories…</p> : storyCollections.isError || storyEpisodes.isError ? <p className="mt-7 border border-[#d8cdb6] bg-white p-5 text-sm text-[#625b4b]">Published stories are temporarily unavailable.</p> : storyCollections.data?.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{storyCollections.data.map(collection => {
          const episodes = storyEpisodes.data?.filter(episode => episode.collection_id === collection.id) ?? [];
          return <article key={collection.id} className="overflow-hidden border border-[#d9cfb9] bg-white">
            {collection.hero_image_url && <img src={collection.hero_image_url} alt={collection.hero_image_alt ?? collection.country_name} loading="lazy" className="aspect-[16/9] w-full object-cover"/>}
            <div className="p-6"><p className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#9a7129]">{collection.country_name} · Country collection</p><h4 className="mt-2 font-serif text-2xl">{collection.title}</h4><p className="mt-3 text-sm leading-relaxed text-[#68675c]">{collection.introduction}</p>
              {episodes.length ? <div className="mt-5 space-y-4">{episodes.map(episode => <div key={episode.id} className="border-t border-[#e6dece] pt-4">{episode.thumbnail_url && <img src={episode.thumbnail_url} alt="" loading="lazy" className="mb-3 aspect-video w-full object-cover"/>}<p className="text-[9px] font-bold uppercase tracking-[.15em] text-[#9a7129]">{episode.content_type.replace(/_/g,' ')}{episode.duration_seconds ? ` · ${Math.round(episode.duration_seconds/60)} min` : ''}</p><h5 className="mt-1 font-serif text-xl">{episode.title}</h5><p className="mt-2 text-xs leading-relaxed text-[#68675c]">{episode.summary}</p>{episode.video_url && <a href={episode.video_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f] underline">Watch the film <ArrowUpRight className="h-3.5 w-3.5"/></a>}{episode.source_name && <p className="mt-2 text-[10px] text-[#777366]">Production/source: {episode.source_name}</p>}</div>)}</div> : <p className="mt-5 border-t border-[#e6dece] pt-4 text-xs text-[#777366]">The collection is published; its next editorial episodes are in development.</p>}
            </div>
          </article>;
        })}</div> : <div className="mt-8 border border-[#d8cdb6] bg-white p-7"><p className="font-serif text-2xl">The first films are in preparation.</p><p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#68675c]">The Global Spotlight is an editorial commitment, not a placeholder for unverified footage. Country films will appear here after production, source verification, rights clearance and editorial approval.</p></div>}
      </div>
    </section>

    <section id="explore" className="scroll-mt-40 mx-auto grid max-w-[1320px] gap-10 px-5 py-20 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:py-28">
      <div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">05 · Explore Africa</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">A continent of extraordinary worlds.</h2></div>
      <div><p className="text-base leading-[1.9] text-[#5b5b50]">{sections[4].body}</p><div className="mt-8 grid gap-3 sm:grid-cols-2">{[{id:'living-planet',icon:Globe2,title:'The Living Planet',desc:'Wildlife, ecosystems, oceans, forests and landscapes.'},{id:'people-civilisations',icon:UsersRound,title:'People & Civilisations',desc:'Heritage, knowledge, culture, food and identity.'},{id:'discovery-experience',icon:Compass,title:'Discovery & Experience',desc:'Places, journeys, cities and communities.'},{id:'human-excellence-innovation',icon:Flag,title:'Human Excellence & Innovation',desc:'Science, enterprise, design, industry and achievement.'},{id:'global-spectacle',icon:Sparkles,title:'Global Spectacle',desc:'Festivals, gatherings, sport, performance and shared global moments.'}].map(item=><article id={`discover-${item.id}`} key={item.title} className="border border-[#d9cfb9] bg-white p-5"><item.icon className="h-5 w-5 text-[#9a7129]"/><h3 className="mt-3 font-serif text-xl">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-[#68675c]">{item.desc}</p></article>)}</div></div>
    </section>

    <section id="legacy" className="scroll-mt-40 bg-[#101810] px-5 py-20 text-[#f7f0df] sm:px-10 lg:py-28"><div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-2"><div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">06 · The Legacy</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">The experience ends. The country’s story continues.</h2></div><p className="self-end text-base leading-[1.9] text-white/70">{sections[5].body}</p></div><div className="mx-auto mt-12 grid max-w-[1320px] gap-4 md:grid-cols-3">{[{title:'The Global Spotlight',desc:'A recurring 30-minute global flagship programme introducing the host nation.'},{title:'Documentary Deep-dives',desc:'Longer films exploring the stories behind the first encounter.'},{title:'Regional Explorations',desc:'A deeper journey through landscapes, communities and ideas.'}].map((item,i)=><article key={item.title} className="border border-white/15 p-6"><p className="text-[10px] font-bold tracking-[.2em] text-[#e5c579]">0{i+1}</p><h3 className="mt-4 font-serif text-2xl">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/60">{item.desc}</p></article>)}</div><div className="mx-auto mt-12 max-w-[1320px] border-t border-white/15 pt-8">
        <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e5c579]">Published country legacies</p>
        {storyCollections.isLoading ? <p className="mt-4 text-sm text-white/60">Loading country collections…</p> : storyCollections.isError ? <p className="mt-4 text-sm text-white/60">Country collections are temporarily unavailable.</p> : storyCollections.data?.length ? <div className="mt-5 grid gap-4 md:grid-cols-3">{storyCollections.data.map(collection=><article key={collection.id} className="border border-white/15 p-5">{collection.hero_image_url&&<img src={collection.hero_image_url} alt={collection.hero_image_alt??collection.country_name} loading="lazy" className="mb-4 aspect-[16/9] w-full object-cover"/>}<p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#e5c579]">{collection.country_name}</p><h3 className="mt-2 font-serif text-2xl">{collection.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/65">{collection.introduction}</p><a href="#spotlight" className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#e5c579]">Explore published stories <ArrowUpRight className="h-3.5 w-3.5"/></a></article>)}</div> : <div className="mt-5 border border-white/15 bg-white/[.035] p-6"><p className="font-serif text-2xl">The first country legacy collection is being prepared.</p><p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/60">After a live edition, the host nation's published collection will remain here. Films, regional journeys and stories will be added only after research, production, rights clearance and editorial approval.</p></div>}
      </div></section>

    <section id="next-chapter" className="scroll-mt-40 mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28"><div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center"><div><p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">07 · The Next Chapter</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">Africa never leaves the stage.</h2></div><div><p className="text-base leading-[1.9] text-[#5b5b50]">{sections[6].body}</p><p className="mt-6 border-l-2 border-[#bd984b] pl-5 font-serif text-2xl leading-relaxed text-[#5b4b2c]">One nation continues to be celebrated. Another prepares to be discovered.</p></div></div><div className="mt-12 flex flex-wrap gap-3"><Link to="/founding-story" className="inline-flex items-center gap-3 bg-[#172116] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#f6e4b4]">Read the founding declaration <ArrowUpRight className="h-4 w-4"/></Link><Link to="/contact" className="inline-flex items-center gap-3 border border-[#9c792f] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#684d1e]">Contact AFRICA SPECTACLE <ArrowUpRight className="h-4 w-4"/></Link></div></section>
  </article>;
}
