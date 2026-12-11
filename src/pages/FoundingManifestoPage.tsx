import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Leaf, Sparkles, Building2, Compass, PartyPopper } from 'lucide-react';

const migrationImage = 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000';
const womenImage = 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=85';

const PILLARS = [
  { icon: Leaf, title: 'Nature & the Living Planet', text: 'Wildlife, oceans, forests, rivers, mountains and natural systems — the living wonders that connect every generation and every nation.' },
  { icon: Heart, title: 'People & Culture', text: 'The people, languages, heritage, food, music, knowledge, creativity and contemporary voices that make Africa a continent of many worlds.' },
  { icon: Compass, title: 'Tourism & Discovery', text: 'Journeys that move beyond the familiar: destinations, landscapes, communities and experiences waiting to be discovered.' },
  { icon: Building2, title: 'Enterprise & Opportunity', text: 'Local enterprise, innovation, investment, skills and partnerships that turn attention into opportunity and enduring value.' },
  { icon: PartyPopper, title: 'Global Celebration', text: 'A shared stage for festivals, gatherings, creativity, sport, storytelling and moments that bring people together across borders.' },
];

const REGIONS = [
  { id: 'north', name: 'North Africa', countries: 'From the Mediterranean coast to the Sahara', text: 'Ancient civilisations, desert landscapes, historic cities, living traditions and contemporary creativity.' },
  { id: 'west', name: 'West Africa', countries: 'Atlantic coast and the western Sahel', text: 'Music, design, fashion, foodways, historic trading cities, coastlines and powerful cultural movements.' },
  { id: 'central', name: 'Central Africa', countries: 'The Congo Basin and surrounding landscapes', text: 'Rainforests, rivers, biodiversity, extraordinary cultural knowledge and communities shaping the future.' },
  { id: 'east', name: 'East Africa', countries: 'The Great Lakes, Horn and Indian Ocean region', text: 'The Great Migration ecosystem, highlands, savannahs, coastlines, heritage and fast-growing creative enterprise.' },
  { id: 'south', name: 'Southern Africa', countries: 'From the Zambezi to the Cape and beyond', text: 'Deserts, wetlands, mountains, wildlife, cities, culture and remarkable journeys across diverse landscapes.' },
];

function ManifestoImage({ src, alt, caption, className = '' }: { src: string; alt: string; caption: string; className?: string }) {
  return <figure className={`relative overflow-hidden bg-[#172018] ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12 text-[10px] tracking-wide text-white/75">{caption}</figcaption></figure>;
}

export function FoundingManifestoPage() {
  const [activeRegion, setActiveRegion] = useState('east');
  const region = REGIONS.find(item => item.id === activeRegion) || REGIONS[3];

  return <article className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[#080d09] text-white">
      <img src={foundingImage} alt="A diverse crowd gathered in celebration, representing the people and shared cultural life at the heart of Africa" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%]"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,8,5,.9),rgba(4,8,5,.32)),linear-gradient(0deg,rgba(4,8,5,.9),transparent_78%)]"/>
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 sm:px-10 lg:px-16 lg:pb-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#f0d38b] sm:text-xs">A founding declaration · AFRICA SPECTACLE</p>
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-[100px]">Africa is<br/><span className="spectacle-gold-text">the story.</span><br/><span className="text-white/80">Never a footnote.</span></h1>
        <p className="mt-7 max-w-2xl font-serif text-xl leading-relaxed text-white/90 sm:text-2xl">A continent of many worlds. A living inheritance of people, places, cultures, creativity and possibility. AFRICA SPECTACLE exists to bring that breadth into the world’s view — on Africa’s own terms.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#11150e]">Discover Kenya 2027 <ArrowUpRight className="h-4 w-4"/></Link><Link to="/participate" className="inline-flex items-center border border-white/55 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white hover:border-[#f4dc91] hover:text-[#f4dc91]">Be part of the movement</Link></div>
      </div>
    </section>

    <section className="bg-[#0b100c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28" aria-labelledby="why-the-world-gathers">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#d7ad46]">The question behind the founding</p>
        <h2 id="why-the-world-gathers" className="mt-5 max-w-5xl font-serif text-4xl leading-tight sm:text-6xl">The world knows how to gather around a great shared experience. <span className="spectacle-gold-text">What will bring the world together for Africa?</span></h2>
        <p className="mt-7 max-w-4xl text-base leading-[1.9] text-white/75 sm:text-lg">Look at the occasions that have become part of the global calendar. They are different in character, but each gives millions of people a recognisable reason to pay attention, participate, travel, connect and return. They turn a shared human passion into a global occasion.</p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'THE FIFA WORLD CUP', line: 'Nations unite through football.', image: 'https://magnificence-agency.com/uploads/medias/fifa-world-cup-1600.webp', alt: 'World Cup trophy in a packed football stadium' },
            { name: 'THE OLYMPIC GAMES', line: 'The world celebrates human potential.', image: 'https://img.buzzfeed.com/buzzfeed-static/static/2026-02/11/17/subbuzz/YRBFgfMMr.jpg', alt: 'Athletes gathered in a spectacular Olympic stadium ceremony' },
            { name: 'GLOBAL MARATHONS', line: 'Cities welcome the world, one stride at a time.', image: 'https://etimg.etb2bimg.com/photo/121611285.cms', alt: 'Thousands of runners filling a city marathon route' },
            { name: 'WORLD RALLY & CULTURAL FESTIVALS', line: 'A destination becomes a global stage.', image: 'https://dirtfish-editorial.s3-accelerate.amazonaws.com/2023/07/UmJTaCex-SI202307210544-780x520.jpg', alt: 'World rally car racing past spectators on a gravel stage' },
          ].map((example, index) => <article key={example.name} className="group overflow-hidden border border-white/15 bg-white/[.035]">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#182019]">
              <img src={example.image} alt={example.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"/>
              <p className="absolute left-4 top-4 text-[10px] font-extrabold tracking-[.2em] text-white drop-shadow">0{index + 1} / GLOBAL REFERENCE</p>
            </div>
            <div className="min-h-[112px] p-4 sm:p-5">
              <h3 className="font-serif text-base leading-snug text-white sm:text-lg">{example.name}</h3>
              <p className="mt-2 text-xs font-semibold leading-snug text-[#f0d38b] sm:text-sm">{example.line}</p>
            </div>
          </article>)}
        </div>

        <div className="mt-14 grid gap-8 border-y border-[#d7ad46]/35 py-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#d7ad46]">The founding question</p><h3 className="mt-4 font-serif text-5xl leading-[1.05] sm:text-7xl">WHY NOT<br/><span className="spectacle-gold-text">AFRICA?</span></h3></div>
          <div className="space-y-5 text-base leading-[1.9] text-white/75">
            <p>Africa has the ingredients for an extraordinary global occasion: the Great Migration and other natural wonders; extraordinary wildlife and landscapes; ancient and living cultures; music, food, creativity and sport; communities, enterprise, innovation and human achievement.</p>
            <p>Yet these stories are often encountered separately — through individual destinations, national campaigns, wildlife documentaries, cultural events and tourism experiences. The opportunity is to connect them through one enduring African identity and a recognisable recurring occasion.</p>
            <p className="font-serif text-2xl leading-relaxed text-[#f1d58b]">Not another event borrowing someone else’s model. An African-founded global property, built around the things only Africa can bring together.</p>
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden border border-[#d7ad46]/30 bg-[#111810] lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div className="relative min-h-[250px] sm:min-h-[340px]">
            <img src="https://images.pexels.com/photos/33687040/pexels-photo-33687040/free-photo-of-vibrant-cultural-festival-crowd-gathering-outdoors.jpeg?auto=compress&dpr=1&h=750&w=1260" alt="A diverse crowd celebrating together at an outdoor cultural gathering" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-[#111810]/35"/>
          </div>
          <div className="flex flex-col justify-center gap-5 px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
            <p className="text-xs font-black uppercase tracking-[.3em] text-[#e2bd66]">AFRICA SPECTACLE</p>
            <p className="max-w-2xl font-serif text-2xl leading-tight text-white sm:text-3xl">A recurring global occasion through which the world can witness, experience and celebrate Africa — its living planet, its people, its cultures and its possibilities.</p>
            <p className="max-w-2xl text-xs leading-relaxed text-white/60">An African-founded global property, with its own identity, partnerships, audience and place in the world.</p>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/experience" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#11150e]">See the first chapter · Kenya 2027 <ArrowUpRight className="h-4 w-4"/></Link>
          <Link to="/migration" className="inline-flex items-center gap-3 border border-white/35 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white hover:border-[#f4dc91] hover:text-[#f4dc91]">Discover the Great Migration <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <p className="spectacle-eyebrow">The founding proposition</p>
      <h2 className="mt-5 max-w-5xl font-serif text-4xl leading-tight sm:text-6xl">A continent of extraordinary natural and human achievement.</h2>
      <p className="mt-6 max-w-4xl text-base leading-[1.9] text-[#55564c]">Across Africa, ecosystems, civilisations, knowledge systems, cultures and contemporary enterprise continue to shape the world. Yet the continent is too often presented through fragments. AFRICA SPECTACLE is an invitation to encounter its breadth, complexity and possibility.</p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['ASIA', 'Innovation, ancient knowledge, ingenuity, living heritage and extraordinary creative energy.', 'from-[#9d5a27] to-[#39251b]'],
          ['EUROPE', 'Architecture, history, art, music, science, design and centuries of cultural exchange.', 'from-[#50617a] to-[#1c2938]'],
          ['THE AMERICAS', 'Creative influence, scale, discovery, sport, music, technology and cultural diversity.', 'from-[#3f755f] to-[#1d302b]'],
          ['OCEANIA', 'Island cultures, Indigenous knowledge, ocean stewardship, landscapes and contemporary creativity.', 'from-[#387b83] to-[#18333b]'],
        ].map(([name, text, tone]) => <article key={name} className={`relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-sm bg-gradient-to-br ${tone} p-6 text-white`}><span className="absolute right-4 top-2 font-serif text-7xl text-white/10">{name.slice(0,1)}</span><p className="text-[10px] font-extrabold tracking-[.28em] text-[#f2d58a]">{name}</p><p className="mt-3 text-sm leading-relaxed text-white/85">{text}</p></article>)}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-[#777366]">Antarctica is also part of our shared planet — a place of extraordinary science, ice and ecological significance, rather than a human cultural region.</p>
    </section>

    <section className="bg-[#0b100c] px-5 py-24 text-center text-[#f8f0dc] sm:px-10 lg:py-36">
      <p className="text-[10px] font-extrabold uppercase tracking-[.38em] text-[#d7ad46]">And then comes the question</p>
      <h2 className="mx-auto mt-7 max-w-6xl font-serif text-6xl leading-[1.02] sm:text-8xl lg:text-[132px]"><span className="spectacle-gold-text">AND WHAT</span><br/><span className="spectacle-gold-text">ABOUT AFRICA?</span></h2>
      <p className="mx-auto mt-8 max-w-3xl font-serif text-xl leading-relaxed text-white/75 sm:text-2xl">Not as a footnote. Not as a single destination. As a continent of living worlds — ready to be experienced on its own terms.</p>
    </section>

    <section className="bg-[#111810] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">A continent-wide canvas</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">One continent. Many regions. A thousand worlds.</h2>
          <p className="mt-6 text-sm leading-[1.9] text-white/70">AFRICA SPECTACLE is conceived as a distributed continental experience: a connected map of destinations, stories, cultural gatherings, natural wonders and opportunities. It is a long-term vision, not a claim that every country or region has already joined or scheduled an event.</p>
          <p className="mt-5 text-xs leading-relaxed text-[#e7cd91]/70">Select a region on the map to explore the kind of stories and experiences it can bring to the collective.</p>
          <div className="mt-8 space-y-2">
            {REGIONS.map(item => <button key={item.id} type="button" onClick={() => setActiveRegion(item.id)} aria-pressed={activeRegion === item.id} className={`flex w-full items-center justify-between border px-4 py-3 text-left transition ${activeRegion === item.id ? 'border-[#d7ad46] bg-[#d7ad46]/10 text-[#f5dfa2]' : 'border-white/10 text-white/65 hover:border-white/30'}`}><span className="text-xs font-bold uppercase tracking-[.12em]">{item.name}</span><ArrowUpRight className="h-4 w-4"/></button>)}
          </div>
        </div>
        <div className="relative rounded-sm border border-[#d7ad46]/25 bg-[radial-gradient(ellipse_at_50%_45%,rgba(191,145,51,.16),transparent_68%)] p-4 sm:p-8">
          <svg viewBox="0 0 520 560" role="img" aria-label="Stylised map of Africa with five selectable regional lights" className="mx-auto h-auto w-full max-w-[500px]">
            <defs><linearGradient id="africaGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e4ac"/><stop offset=".5" stopColor="#b9852e"/><stop offset="1" stopColor="#f4d987"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <path d="M236 28 L287 42 318 70 354 84 382 118 414 143 426 180 411 211 430 240 405 272 397 313 375 350 359 398 332 435 307 493 278 530 254 500 238 462 213 426 194 388 173 361 155 325 126 297 104 262 83 232 92 198 76 174 91 145 114 122 128 93 159 74 183 45 210 31 Z" fill="url(#africaGold)" fillOpacity=".16" stroke="#d7ad46" strokeWidth="2.2"/>
            <path d="M236 28 L287 42 318 70 354 84 382 118 414 143 426 180 411 211 430 240 405 272 397 313 375 350 359 398 332 435 307 493 278 530 254 500 238 462 213 426 194 388 173 361 155 325 126 297 104 262 83 232 92 198 76 174 91 145 114 122 128 93 159 74 183 45 210 31 Z" fill="none" stroke="#f1d58c" strokeOpacity=".22" strokeWidth="1"/>
            <path d="M120 190 Q250 165 410 195 M110 270 Q250 245 400 280 M150 345 Q250 325 370 350" fill="none" stroke="#d7ad46" strokeOpacity=".25" strokeDasharray="4 7"/>
            {[
              {id:'north',x:246,y:116,label:'N'},
              {id:'west',x:157,y:242,label:'W'},
              {id:'central',x:253,y:287,label:'C'},
              {id:'east',x:333,y:262,label:'E'},
              {id:'south',x:277,y:423,label:'S'},
            ].map(pin => <g key={pin.id} onClick={() => setActiveRegion(pin.id)} role="button" tabIndex={0} aria-label={REGIONS.find(item => item.id === pin.id)?.name} onKeyDown={event => {if(event.key === 'Enter' || event.key === ' '){event.preventDefault();setActiveRegion(pin.id);}}} className="cursor-pointer">
              <circle cx={pin.x} cy={pin.y} r={activeRegion === pin.id ? 19 : 13} fill="#d7ad46" fillOpacity={activeRegion === pin.id ? .28 : .12} filter={activeRegion === pin.id ? 'url(#glow)' : undefined}/>
              <circle cx={pin.x} cy={pin.y} r={activeRegion === pin.id ? 7 : 5} fill={activeRegion === pin.id ? '#fff0bd' : '#d7ad46'} stroke="#fff0bd" strokeWidth="1.5"/>
              <text x={pin.x+13} y={pin.y+4} fontSize="10" fill="#f6e4ac" fontWeight="700">{pin.label}</text>
            </g>)}
            <circle cx="365" cy="278" r="7" fill="#f7e7ad" stroke="#fff" strokeWidth="1.5"/><circle cx="365" cy="278" r="18" fill="none" stroke="#f7e7ad" strokeOpacity=".8" strokeWidth="1.2"/><text x="384" y="282" fontSize="10" fill="#fff0bd" fontWeight="700">KENYA</text>
          </svg>
          <div className="mt-5 border-t border-[#d7ad46]/25 pt-5">
            <p className="text-[9px] font-extrabold uppercase tracking-[.25em] text-[#d7ad46]">Selected region</p>
            <h3 className="mt-2 font-serif text-2xl text-[#f7e7ad]">{region.name}</h3>
            <p className="mt-1 text-xs text-white/50">{region.countries}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{region.text}</p>
          </div>
          <p className="mt-5 text-[9px] leading-relaxed text-white/35">Illustrative regional concept map — not a political boundary map or a representation of confirmed country participation.</p>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <p className="spectacle-eyebrow">The five spectacle pillars</p>
      <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">A collective experience built around what makes a place extraordinary.</h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PILLARS.map(({icon:Icon,title,text},index)=><article key={title} className="border border-[#d9c9a7] bg-[#fbf7ee] p-5"><span className="text-[10px] font-extrabold tracking-[.2em] text-[#b68b37]">0{index+1}</span><Icon className="mt-5 h-6 w-6 text-[#98702c]"/><h3 className="mt-4 font-serif text-xl">{title}</h3><p className="mt-3 text-xs leading-relaxed text-[#5b5a50]">{text}</p></article>)}
      </div>
    </section>

    <section className="grid min-h-[520px] bg-[#101810] text-[#f7f0df] lg:grid-cols-2">
      <ManifestoImage src={migrationImage} alt="A vast moving herd across the African plains" caption="The Great Migration · A shared Serengeti–Mara ecosystem" className="min-h-[360px] lg:min-h-[620px]"/>
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">The inaugural natural centrepiece</p>
        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">KENYA LIGHTS UP.</h2>
        <p className="mt-3 font-serif text-2xl text-[#f1d58b]">The founding home. The first chapter.</p>
        <p className="mt-7 text-sm leading-[1.9] text-white/75">Kenya is the permanent founding home of AFRICA SPECTACLE. The inaugural 2027 edition places the Great Migration at the heart of the story — within the shared Serengeti–Mara ecosystem that connects Tanzania and Kenya.</p>
        <p className="mt-5 text-sm leading-[1.9] text-white/75">The migration is not a performance scheduled for an audience. Wildlife movement and river crossings cannot be guaranteed on fixed dates. Our role is to invite the world to witness responsibly, respect wildlife and discover Kenya's wider natural and cultural wonders.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/migration" className="inline-flex items-center gap-3 border border-[#d9b65e] px-5 py-3 text-xs font-bold uppercase tracking-[.16em] text-[#f0d38b]">Explore the Great Migration <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[.16em] text-white/80">THE KENYA EXPERIENCE <ArrowUpRight className="h-4 w-4"/></Link></div>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div><p className="spectacle-eyebrow">The women of our world</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">To the women who help make the world a home for humanity.</h2></div>
        <div className="space-y-5 text-base leading-[1.9] text-[#55564c]"><p>We honour women across nations, generations and walks of life: mothers, daughters, teachers, farmers, artists, scientists, entrepreneurs, conservationists, workers, innovators and leaders.</p><p>We do not define women by a single role. We celebrate their dignity, freedom, knowledge, courage, creativity, leadership and contribution — and the right of every woman to shape her own future.</p><p>This is a dedication to women as a force in the story of humanity: not a footnote, not a symbol, but makers of the present and architects of what comes next.</p><Link to="/motherland" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#75551f]">Read the Motherland dedication <ArrowUpRight className="h-4 w-4"/></Link></div>
      </div>
      <ManifestoImage src={womenImage} alt="Portrait of an African woman in traditional beadwork" caption="Women, identity and the many voices shaping our shared future" className="mt-12 h-[360px] sm:h-[540px]"/>
    </section>

    <section className="bg-[#0b120c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl"><p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">One shared home</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">We are not visitors to the planet. We are part of it.</h2><p className="mt-8 max-w-4xl text-lg leading-[1.9] text-white/80">We are its sons and daughters. We breathe the same air, depend on the same natural systems and inherit a future that no border can contain. Our languages and cultures may differ; our lives remain connected. When we protect nature, honour people and make room for one another, we protect the conditions that make human life possible.</p><p className="mt-7 max-w-4xl font-serif text-2xl leading-relaxed text-[#f1d58b] sm:text-3xl">The invitation is not simply to see Africa. It is to rediscover what we share.</p></div>
    </section>

    <section className="relative isolate overflow-hidden bg-[#f6f0e4] px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl text-center"><p className="spectacle-eyebrow">The founding commitment</p><h2 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">This is <span className="spectacle-gold-text">AFRICA SPECTACLE.</span></h2><p className="mx-auto mt-7 max-w-3xl font-serif text-2xl leading-relaxed text-[#34392f] sm:text-3xl">A global platform to celebrate nature, people, culture, enterprise and our shared humanity.</p><p className="mx-auto mt-7 max-w-3xl text-sm leading-relaxed text-[#626054]">Kenya is the permanent founding home. The inaugural expression takes place in 2027, with the Great Migration as its central natural story and Kenya's wider wonders as an invitation to discover more. The first chapter belongs to a much longer journey across Africa.</p><div className="mt-10 flex flex-wrap justify-center gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[#172116] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#f6e4b4] hover:bg-[#263526]">Kenya 2027 calendar <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border border-[#9c792f] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#684d1e]">Explore the experience <ArrowUpRight className="h-4 w-4"/></Link></div><div className="mt-12 flex items-center justify-center gap-3 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#80632c]"><Sparkles className="h-4 w-4"/> The World Comes to Witness Africa</div></div>
    </section>
  </article>;
}
