import type { ComponentType } from 'react';
import { ArrowUpRight, ExternalLink, Globe2, MapPin, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CountryFlagMap } from '../components/CountryFlagMap';

type Chapter = {
  id: string;
  title: string;
  summary: string;
  content?: Record<string, unknown>;
  links: { label: string; to: string }[];
  icon: ComponentType<{ className?: string }>;
};

type CountryProfileTemplateProps = {
  country: { code: string; name: string; slug: string; flag_map_url: string | null };
  profile: { title?: string | null; tagline?: string | null; introduction?: string | null } | null;
  story: { introduction?: string | null } | null;
  chapters: Chapter[];
};

function paragraphs(content?: Record<string, unknown>): string[] {
  if (!content) return [];
  const values: unknown[] = [content.body, content.description, content.editorial];
  if (Array.isArray(content.paragraphs)) values.push(...content.paragraphs);
  return values.filter((value): value is string => typeof value === 'string' && value.trim().length > 0);
}

export function CountryProfileTemplate({ country, profile, story, chapters }: CountryProfileTemplateProps) {
  const introduction = profile?.introduction ?? story?.introduction
    ?? `This permanent country profile brings together the stories, people, living planet, heritage, destinations, enterprise and visitor information of ${country.name}. It is distinct from any time-bound national AFRICA SPECTACLE edition.`;
  const destinations = chapters.filter(chapter => ['places-journeys', 'destinations-journeys', 'featured-destinations'].includes(chapter.id));
  const travel = chapters.filter(chapter => ['travel', 'plan-your-travel', 'visitor-information'].includes(chapter.id));
  const facts = chapters.filter(chapter => ['country-at-a-glance', 'at-a-glance', 'country-facts'].includes(chapter.id));
  const socialLinks = [
    ['Instagram', 'https://www.instagram.com/africaspectacle/'],
    ['Facebook', 'https://www.facebook.com/africaspectacle/'],
    ['YouTube', 'https://www.youtube.com/@africaspectacle'],
    ['LinkedIn', 'https://www.linkedin.com/company/africaspectacle/'],
  ] as const;

  const nav = [
    ['#explore-country', 'Explore the Country'],
    ['#featured-destinations', 'Featured Destinations'],
    ['#national-edition', 'National Edition'],
    ['#plan-your-travel', 'Plan Your Travel'],
    ['#country-at-a-glance', `${country.name} at a Glance`],
    ['#social-media', 'Social Media'],
  ];

  return <main className="as-country-page min-h-screen bg-[#f6f0e4] text-[#1c241b]">
    <div className="mx-auto grid w-full max-w-[1600px] gap-5 px-3 py-5 sm:px-5 lg:grid-cols-[218px_minmax(0,1fr)] lg:gap-7 lg:px-8 lg:py-7">
      <aside className="as-country-hanging-nav lg:sticky lg:top-28 lg:h-fit">
        <div className="border border-[#c9b98f] bg-[#101810] p-4 text-white shadow-[0_12px_32px_rgba(20,24,15,.16)]">
          <Link to="/countries" className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#e5c579] hover:text-white"><ArrowUpRight className="h-3.5 w-3.5" /> All countries</Link>
          <p className="border-b border-white/15 pb-3 font-serif text-xl">Explore {country.name}</p>
          <nav aria-label={`${country.name} country navigation`} className="mt-2 flex flex-col">
            {nav.map(([href, label]) => <a key={href} href={href} className="border-b border-white/10 px-1 py-3 text-[11px] font-semibold tracking-wide text-white/75 transition hover:pl-2 hover:text-[#efd18a]">{label}</a>)}
          </nav>
          <div className="mt-4 border-t border-white/15 pt-4">
            <p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#d9bd78]">The national edition</p>
            <p className="mt-2 font-serif text-lg leading-tight text-white">National edition information</p>
            <p className="mt-2 text-[10px] leading-relaxed text-white/55">Edition details are published separately when formally announced.</p>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <section id="explore-country" className="scroll-mt-28">
          <div className="mb-4 grid gap-3 border-b border-[#d8cbb2] pb-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="min-w-0">
              <h1 className="font-serif text-[30px] leading-[1.08] tracking-[-.025em] text-[#182117] sm:text-[34px]"><span className="border-b-2 border-[#c49a45] pb-0.5">Explore</span> the Country</h1>
              <p className="mt-2.5 max-w-3xl text-[13px] leading-[1.65] text-[#68675c]">{introduction}</p>
              {profile?.tagline && <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#98702c]">{profile.tagline}</p>}
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <CountryFlagMap countryCode={country.code} countryName={country.name} imageUrl={country.flag_map_url} className="h-12 w-12 shrink-0 object-contain" />
              <Link to="/countries" className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#b18b43] pb-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#76571f] transition hover:text-[#182117]">All Africa <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
            {chapters.filter(chapter => !['film-video-experience', 'kenya-2027', 'travel', 'plan-your-travel', 'visitor-information', 'country-at-a-glance', 'at-a-glance', 'country-facts'].includes(chapter.id)).map(chapter => {
              const Icon = chapter.icon;
              return <a key={chapter.id} href={`#chapter-${chapter.id}`} className="group flex aspect-[1.72/1] min-w-0 flex-col justify-end border border-[#c9b98f] bg-[#101810] p-4 text-white transition hover:border-[#c49a45]">
                <Icon className="mb-3 h-5 w-5 text-[#e7c77e]" />
                <span className="font-serif text-base leading-tight sm:text-lg">{chapter.title}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#f0d58f]">Explore <ArrowUpRight className="h-3 w-3" /></span>
              </a>;
            })}
          </div>
        </section>

        <section id="featured-destinations" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-4 sm:p-5">
          <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#e7dece] pb-3"><h2 className="font-serif text-[26px] leading-tight tracking-[-.02em]">Featured Destinations</h2><span className="text-[10px] font-bold uppercase tracking-wider text-[#795b23]">{country.name}</span></div>
          {destinations.length ? destinations.map(chapter => <article key={chapter.id} className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <div><h3 className="font-serif text-2xl">{chapter.title}</h3><p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#68675c]">{chapter.summary}</p>{paragraphs(chapter.content).map((paragraph, index) => <p key={index} className="mt-3 max-w-4xl text-sm leading-relaxed text-[#68675c]">{paragraph}</p>)}</div>
            <div className="flex flex-wrap content-start gap-2">{chapter.links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 border border-[#d7c49d] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#70551f]">{link.label}<ArrowUpRight className="h-3 w-3" /></Link>)}</div>
          </article>) : <p className="border border-dashed border-[#d8cbb2] bg-[#faf7f0] p-5 text-sm leading-relaxed text-[#68675c]">Destination features for {country.name} will appear here as country-specific research and editorial content are approved for publication.</p>}
        </section>

        <section id="national-edition" className="mt-8 scroll-mt-28 border border-[#c9b98f] bg-[#101810] p-5 text-white sm:p-7">
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#e5c579]">The national edition</p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">{country.name} · AFRICA SPECTACLE</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75">Each country has its own national expression within AFRICA SPECTACLE. Edition dates, programmes and participation details are shown here only when formally published.</p>
        </section>

        <section id="plan-your-travel" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-5 sm:p-6">
          <div className="flex items-center gap-3"><Plane className="h-5 w-5 text-[#9a742f]" /><div><h2 className="font-serif text-3xl">Plan Your Travel</h2><p className="mt-1 text-sm text-[#68675c]">Country-specific visitor information and travel resources.</p></div></div>
          {travel.length ? travel.map(chapter => <article key={chapter.id} className="mt-5 border-t border-[#e7dece] pt-4"><h3 className="font-serif text-xl">{chapter.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#68675c]">{chapter.summary}</p>{paragraphs(chapter.content).map((paragraph, index) => <p key={index} className="mt-3 text-sm leading-relaxed text-[#68675c]">{paragraph}</p>)}<div className="mt-4 flex flex-wrap gap-2">{chapter.links.map(link => <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 border border-[#d7c49d] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#70551f]">{link.label}<ArrowUpRight className="h-3 w-3" /></Link>)}</div></article>) : <p className="mt-5 text-sm leading-relaxed text-[#68675c]">Travel guidance, official visitor resources and independent booking links will be added when verified for {country.name}.</p>}
        </section>

        <section id="country-at-a-glance" className="mt-8 scroll-mt-28 border border-[#c9b98f] bg-[#101810] p-5 text-white sm:p-6">
          <div className="flex items-center gap-3 border-b border-white/15 pb-4"><Globe2 className="h-7 w-7 text-[#efd18a]" /><div><h2 className="font-serif text-3xl">{country.name} at a Glance</h2><p className="mt-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#efd18a]">Country profile · {country.code}</p></div></div>
          {facts.length ? facts.map(chapter => <article key={chapter.id} className="mt-4"><p className="text-sm leading-relaxed text-white/75">{chapter.summary}</p>{paragraphs(chapter.content).map((paragraph, index) => <p key={index} className="mt-3 text-sm leading-relaxed text-white/75">{paragraph}</p>)}</article>) : <p className="mt-4 text-sm leading-relaxed text-white/75">A concise national reference for {country.name} will be presented here as verified country facts are approved for publication.</p>}
          <Link to={`/countries/${country.slug}/places`} className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#efd18a] underline">Explore {country.name} <MapPin className="h-3.5 w-3.5" /></Link>
        </section>

        <section id="social-media" className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-[#fffdf8] p-5 sm:p-6">
          <div className="flex items-end justify-between gap-3"><div><h2 className="font-serif text-3xl">Social Media</h2><p className="mt-2 text-sm text-[#68675c]">Follow AFRICA SPECTACLE for country stories, films and announcements.</p></div><ExternalLink className="h-5 w-5 text-[#98702c]" /></div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{socialLinks.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="border border-[#e4dac8] bg-[#f8f4eb] px-3 py-3 text-center text-xs font-bold text-[#282b22] transition hover:border-[#b68b3b]">{name}</a>)}</div>
        </section>

        {chapters.filter(chapter => !destinations.includes(chapter) && !travel.includes(chapter) && !facts.includes(chapter)).map(chapter => {
          const Icon = chapter.icon;
          return <section id={`chapter-${chapter.id}`} key={chapter.id} className="mt-8 scroll-mt-28 border border-[#d8cbb2] bg-white p-5 sm:p-7">
            <div className="flex items-center gap-3"><Icon className="h-5 w-5 text-[#98702c]" /><h2 className="font-serif text-2xl">{chapter.title}</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-[#68675c]">{chapter.summary}</p>
            {paragraphs(chapter.content).map((paragraph, index) => <p key={index} className="mt-3 text-sm leading-relaxed text-[#68675c]">{paragraph}</p>)}
            <div className="mt-4 flex flex-wrap gap-3">{chapter.links.map(link => <Link key={link.to} to={link.to} className="text-xs font-bold text-[#76571f] underline">{link.label}</Link>)}</div>
          </section>;
        })}
      </div>
    </div>
  </main>;
}
