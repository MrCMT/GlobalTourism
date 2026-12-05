import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, HeartHandshake, PawPrint, Sparkles, Users } from 'lucide-react';
import { EventHero } from '../components/common/EventHero';

const PILLARS = [
  { icon: PawPrint, title: 'Nature & the Living Planet', text: 'Wildlife, migration, biodiversity and extraordinary natural places.' },
  { icon: Users, title: 'People & Culture', text: 'Living heritage, music, art, food, creativity and African stories.' },
  { icon: Globe2, title: 'Tourism & Discovery', text: 'Destinations, hospitality, adventure and meaningful visitor journeys.' },
  { icon: HeartHandshake, title: 'Enterprise & Opportunity', text: 'Innovation, agriculture, investment, trade and African enterprise.' },
  { icon: Sparkles, title: 'Global Celebration', text: 'Signature experiences that connect communities and audiences worldwide.' },
];

const VISUAL_STORIES = [
  {
    title: 'The living migration',
    subtitle: 'A moving story across the Serengeti–Mara ecosystem',
    image: 'https://images.pexels.com/photos/33734692/pexels-photo-33734692.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'A sweeping aerial view of wildebeest moving across the Maasai Mara grasslands',
    credit: 'Lloyd Alozie · Pexels',
    href: 'https://www.pexels.com/photo/aerial-view-of-wildebeest-migration-in-maasai-mara-33734692/',
  },
  {
    title: 'People, heritage and pride',
    subtitle: 'Culture is living, diverse and carried by its people',
    image: 'https://images.pexels.com/photos/35034041/pexels-photo-35034041.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Maasai community members performing a traditional dance in Kenya',
    credit: 'Shakir Mohamed · Pexels',
    href: 'https://www.pexels.com/photo/vibrant-maasai-tribe-dance-in-kenya-35034041/',
  },
  {
    title: 'A continent looking forward',
    subtitle: 'Cities, creativity, enterprise and new possibilities',
    image: 'https://images.pexels.com/photos/35034071/pexels-photo-35034071.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Maasai performers in traditional dress in an outdoor cultural celebration',
    credit: 'Shakir Mohamed · Pexels',
    href: 'https://www.pexels.com/photo/masai-tribesmen-performing-traditional-dance-in-kenya-35034071/',
  },
];

export function HomePage() {
  return (
    <div className="bg-[#f7f2e8]">
      <EventHero />
      <section className="relative z-10 border-y border-[#c7a45d]/35 bg-[#0b100c] text-[#f8f0dc]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-5 gap-y-8 px-5 py-9 sm:px-10 lg:grid-cols-5 lg:gap-7 lg:px-16 lg:py-11">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-gold-300/50 text-gold-300"><Icon className="h-4 w-4" strokeWidth={1.5}/></span>
              <div><h2 className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-gold-200 sm:text-[10px]">{title}</h2><p className="mt-2 text-[11px] leading-relaxed text-sand-100/65">{text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#0b100c] px-5 pb-20 pt-8 text-white sm:px-10 lg:pb-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.3em] text-gold-300">Africa in living colour</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-[#fff8e8] sm:text-5xl">Not just a place to visit.<br/><span className="spectacle-gold-text">A feeling to carry home.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/60">A first glimpse of the nature, people and possibility that make this continent extraordinary.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {VISUAL_STORIES.map((story, index) => (
              <article key={story.title} className="group relative min-h-[390px] overflow-hidden bg-[#20291e]">
                <img src={story.image} alt={story.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="text-[9px] font-bold uppercase tracking-[.25em] text-gold-200">0{index + 1} / Africa Spectacle</span>
                  <h3 className="mt-3 font-serif text-2xl text-white sm:text-3xl">{story.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{story.subtitle}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[10px] text-white/55">{story.credit}</span>
                    <a href={story.href} target="_blank" rel="noreferrer" className="text-[10px] font-semibold uppercase tracking-wider text-gold-200 underline decoration-gold-200/50 underline-offset-4">Photo source</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-relaxed text-white/40">Temporary editorial imagery used under the respective platform licences. Images are illustrative and are not representations of confirmed 2027 event activity. See the image credits register.</p>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#f7f2e8] px-5 py-20 sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-16 top-8 w-72 opacity-[.07]"><img src="/africa-spectacle-logo.svg" alt="" aria-hidden="true" /></div>
        <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="spectacle-eyebrow">A permanent global brand · Founded in Kenya</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#182016] sm:text-6xl">The world comes<br/><span className="spectacle-gold-text">to witness Africa.</span></h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-[#4c4b3f]">AFRICA SPECTACLE brings the world's attention to extraordinary natural, cultural and human experiences. It connects people, places, wildlife, creativity and enterprise through unforgettable experiences and international storytelling.</p>
            <p className="mt-5 text-sm leading-relaxed text-[#6c6859]">Kenya is the permanent founding home. The inaugural 2027 story is the Great Migration, a shared Serengeti–Mara ecosystem across Kenya and Tanzania. The brand's identity remains constant while its stories and participants reflect Africa's diversity.</p>
            <Link to="/experience" className="mt-8 inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">Discover the experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>
      <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <p className="spectacle-eyebrow text-gold-300">The inaugural chapter · 2027</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Kenya opens the stage.<br/><span className="spectacle-gold-text">Africa tells its story.</span></h2>
            <Link to="/participate" className="inline-flex shrink-0 items-center gap-3 border border-gold-200/70 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#11150e] hover:brightness-110">Join the Experience <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-sand-100/55">The Great Kenya Experience is an independent initiative under development. Dates, venues, programme elements and partners remain subject to confirmation and formal approvals. Registration is not permission to enter a protected area. Protected-area access remains subject to the relevant authorities and applicable permits.</p>
        </div>
      </section>
    </div>
  );
}
