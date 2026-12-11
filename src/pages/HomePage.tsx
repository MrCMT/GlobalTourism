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
  { eyebrow: 'The living migration', title: 'A journey written by nature', text: 'Witness the movement of immense herds across the connected Serengeti–Mara ecosystem.', image: 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000', alt: 'A vast herd of wildebeest moving across the African savannah', credit: 'Photo: Doina Gavrilov / Unsplash · Serengeti, Tanzania', href: '/migration' },
  { eyebrow: 'Guardians of the wild', title: 'A world worth protecting', text: 'The beauty of the Mara is also the living future we share responsibility for.', image: 'https://images.unsplash.com/photo-1745526180300-443ef46e6a73?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000', alt: 'An elephant standing in the Maasai Mara landscape', credit: 'Photo: Craig Stevenson / Unsplash · Maasai Mara, Kenya', href: '/discover' },
  { eyebrow: 'First light over Africa', title: 'Moments that stay with you', text: 'From first light to the last glow on the horizon, Africa invites us to feel the world differently.', image: 'https://images.unsplash.com/photo-1756475471671-48813cf5ea5b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000', alt: 'An acacia tree silhouetted against a dramatic orange African sunrise', credit: 'Photo: Catherine Merlin / Unsplash · Maasai Mara, Kenya', href: '/experience' },
  { eyebrow: 'The women of our world', title: 'Heritage carried forward', text: 'Celebrate women whose artistry, knowledge, leadership and care help shape communities.', image: 'https://sxjtwgwcxusxebweapod.supabase.co/storage/v1/object/public/gkme-public-media/motherland/mothers.jpeg', alt: 'A mother and child sharing a moment of care and connection', credit: 'AFRICA SPECTACLE · Motherland collection', href: '/motherland' },
  { eyebrow: 'The Indian Ocean coast', title: 'Where the land meets the sea', text: 'Discover Kenya beyond the savannah: coastal light, palm-lined shores and the Indian Ocean.', image: 'https://images.unsplash.com/photo-1691161510065-298039a5b51b?auto=format&fit=crop&w=1800&q=80', alt: 'Sunset over a palm-lined beach at Diani on the Kenyan coast', credit: 'Photo: Flo P / Unsplash · Diani Beach, Kenya', href: '/discover' },
  { eyebrow: 'The river crossing', title: 'The moment the world holds its breath', text: 'A documented Mara River crossing within the connected Serengeti–Mara ecosystem.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg', alt: 'Wildebeest crossing the Mara River in a dense moving herd', credit: 'Photo: Kidoleeee / Wikimedia Commons · CC BY-SA 4.0', href: '/migration' },
  { eyebrow: 'The thunder of Victoria Falls', title: 'A continent in breathtaking motion', text: 'Feel the power of one of Africa’s great natural wonders, where the Zambezi pours into a vast curtain of water and rising mist.', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Victoria_Falls_Image.jpg', alt: 'Wide view of Victoria Falls with water cascading over the cliff into mist', credit: 'Photo: Ludovico Mazzocchi / Wikimedia Commons · CC BY-SA 4.0', href: '/discover' },
  { eyebrow: 'People and possibility', title: 'A continent shaped by its people', text: 'Meet the creativity, confidence and everyday brilliance that move African communities forward.', image: 'https://sxjtwgwcxusxebweapod.supabase.co/storage/v1/object/public/gkme-public-media/motherland/builders.webp', alt: 'African women contributing to their communities and building the future', credit: 'AFRICA SPECTACLE · Motherland collection', href: '/motherland' },
  { eyebrow: 'The living continent', title: 'Landscapes without limits', text: 'From open plains to ancient horizons, discover the scale and diversity of Africa’s natural world.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85', alt: 'African wildlife in a wide natural landscape', credit: 'Photo: Unsplash', href: '/discover' },
];

export function HomePage() {
  return (
    <div className="bg-[#f7f2e8]">
      <EventHero />
      <section className="relative z-10 border-y border-[#c7a45d]/35 bg-[#0b100c] text-[#f8f0dc]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-5 gap-y-8 px-5 py-9 sm:px-10 lg:grid-cols-5 lg:gap-7 lg:px-16 lg:py-11">
          {PILLARS.map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-3"><span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-gold-300/50 text-gold-300"><Icon className="h-4 w-4" strokeWidth={1.5}/></span><div><h2 className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-gold-200 sm:text-[10px]">{title}</h2><p className="mt-2 text-sm leading-relaxed text-sand-100/75">{text}</p></div></div>)}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f7f2e8] px-5 py-20 sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-16 top-8 w-72 opacity-[.07]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
        <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="spectacle-eyebrow">A permanent global brand · Founded in Kenya</p><h2 className="mt-5 font-serif text-4xl leading-tight text-[#182016] sm:text-6xl">THE WORLD COMES<br/><span className="spectacle-gold-text">TO WITNESS AFRICA.</span></h2></div>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-[#4c4b3f]">AFRICA SPECTACLE is a permanent Africa-wide platform and recurring global showcase. It brings together the continent’s natural worlds, people, cultures, destinations, knowledge, creativity, industries, achievements and opportunities — connecting African audiences with the wider world.</p>
            <p className="mt-5 text-sm leading-relaxed text-[#6c6859]">Kenya is the founding home and the first national edition. THE KENYA EXPERIENCE, 23–25 July 2027, places the Great Wildebeest Migration at the centre of a wider presentation of Kenya’s landscapes, communities, culture and enterprise. The migration is the anchor of this edition, not the limit of the AFRICA SPECTACLE platform.</p>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4"><Link to="/founding-story" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">Discover our founding story <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">Discover the experience <ArrowUpRight className="h-4 w-4"/></Link><Link to="/calendar" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-[#6f501d] transition hover:gap-5">View the 2027 calendar <ArrowUpRight className="h-4 w-4"/></Link></div>
          </div>
        </div>
      </section>
      <section className="bg-[#f7f2e8] px-5 py-16 sm:px-10 lg:py-20" aria-labelledby="africa-pathways-heading">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-3xl">
            <p className="spectacle-eyebrow">One continent · Many worlds</p>
            <h2 id="africa-pathways-heading" className="mt-4 font-serif text-4xl leading-tight text-[#182016] sm:text-5xl">Discover the Africa beyond the headlines.</h2>
            <p className="mt-5 text-base leading-relaxed text-[#5c5b50]">Explore the places, people, cultures, knowledge, industries and ideas that make every African country distinct. AFRICA SPECTACLE connects these stories in one growing platform.</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/discover" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">01 · Places & nature</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Kenya destinations</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Begin with Kenya’s landscapes, wildlife, natural wonders, cities and journeys as the wider Africa catalogue grows.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">Explore destinations <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
            <Link to="/culture" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">02 · People & identity</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Kenyan culture & food</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Explore Kenyan traditions, contemporary creativity, food, music and community knowledge.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">Explore culture <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
            <Link to="/business" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">03 · Capability & enterprise</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Kenya enterprise & opportunity</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Explore Kenya’s enterprise, agriculture, innovation, production and trade capabilities.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">Explore enterprise <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
            <Link to="/visual-stories" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">04 · Stories & media</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Africa stories</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Experience the continent through visual stories, films, people and places.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">View the stories <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
            <Link to="/participate" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">05 · People-powered</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Participate & contribute</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Take part as a visitor, school, community, contributor or African ambassador.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">Get involved <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
            <Link to="/partners" className="group border border-[#d8cdb6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58a3a] hover:shadow-lg">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">06 · Collaboration</p><h3 className="mt-3 font-serif text-2xl text-[#182016]">Partner with us</h3><p className="mt-3 text-sm leading-relaxed text-[#68675c]">Connect as a government, institution, business, sponsor, media or delivery partner.</p><span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#77551f]">Explore partnership <ArrowUpRight className="h-4 w-4"/></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <p className="spectacle-eyebrow text-gold-300">The inaugural national edition · Kenya · 23–25 July 2027</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Kenya opens the stage.<br/><span className="spectacle-gold-text">Africa tells its story.</span></h2>

          </div>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-sand-100/80">The inaugural Kenya experience takes place across 23–25 July 2027: THE INAUGURAL on Friday, THE GRAND SPECTACLE on Saturday and THE LEGACY on Sunday.</p><p className="mt-4 max-w-3xl text-sm leading-relaxed text-sand-100/55">The Great Wildebeest Migration is the central natural attraction of the inaugural Kenya experience. Kenya’s wider landscapes, cultures, creativity and enterprise complete the story.</p><Link to="/calendar" className="mt-7 inline-flex items-center gap-3 border-b border-gold-300 pb-2 text-xs font-extrabold uppercase tracking-[0.17em] text-gold-200">Explore the three-day framework <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </section>
      <section className="bg-[#111810] px-5 pb-20 pt-16 text-[#f8f0dc] sm:px-10 lg:pb-28 lg:pt-24" aria-labelledby="visual-stories-heading">
        <div className="mx-auto max-w-[1320px]">
          <p className="spectacle-eyebrow text-gold-300">AFRICA SPECTACLE</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 id="visual-stories-heading" className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Some journeys are<br/><span className="spectacle-gold-text">felt, not just seen.</span></h2>
            <p className="max-w-md text-sm leading-relaxed text-[#e8dfc9]/70">Begin with the Great Migration, then explore the wider natural, cultural and human story of Africa.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {VISUAL_STORIES.map((story, index) => (
              <Link key={story.eyebrow} to={story.href} className="group relative isolate min-h-[420px] overflow-hidden bg-[#20271d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c777]">
                <img src={story.image} alt={story.alt} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080c08] via-[#080c08]/35 to-transparent" />
                <div className="absolute left-5 top-5 border border-white/35 bg-black/25 px-3 py-2 text-[9px] font-bold uppercase tracking-[.18em] text-[#f5e8c5] backdrop-blur-sm">0{index + 1} / 09</div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#e8c777]">{story.eyebrow}</p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-white">{story.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{story.text}</p>
                  <p className="mt-5 text-[9px] tracking-wide text-white/50">{story.credit}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-[#d6c9a9] bg-[#eee5d2] px-5 py-16 sm:px-10 lg:py-20" aria-labelledby="motherland-dedication-heading">
        <div className="mx-auto grid max-w-[1320px] gap-8 md:grid-cols-[.9fr_1.1fr] md:items-center">
          <div><p className="spectacle-eyebrow">A dedication to the women of our world</p><h2 id="motherland-dedication-heading" className="mt-4 max-w-xl font-serif text-4xl leading-tight text-[#182016] sm:text-5xl">To the women who have helped make the world a home for humanity.</h2></div>
          <div className="max-w-2xl">
            <p className="text-base leading-relaxed text-[#4c4b3f]">We honour women across every nation and generation: mothers and daughters, caregivers and teachers, farmers and builders, scientists and artists, entrepreneurs and leaders. We celebrate their dignity, contribution, creativity and right to shape the future.</p>
            <Link to="/motherland" className="mt-7 inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.17em] text-[#6f501d] transition hover:gap-5">Read our Motherland dedication <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>

    </div>
  );
}
