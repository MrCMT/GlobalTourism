import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Heart, Leaf, Sparkles, Users } from 'lucide-react';

const migrationImage = 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000';
const womenImage = 'https://images.unsplash.com/photo-1587751544229-1a13176e5d63?auto=format&fit=crop&w=1800&q=80';
const peopleImage = 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=85';
const fallsImage = 'https://upload.wikimedia.org/wikipedia/commons/2/21/Victoria_Falls_Image.jpg';

function ManifestoImage({ src, alt, caption, className = '' }: { src: string; alt: string; caption: string; className?: string }) {
  return <figure className={`relative overflow-hidden bg-[#172018] ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12 text-[10px] tracking-wide text-white/75">{caption}</figcaption></figure>;
}

const PRINCIPLES = [
  { icon: Leaf, title: 'Nature & the living planet', text: 'The wildlife, oceans, forests, rivers, mountains and natural systems that remind us how extraordinary—and interconnected—life is.' },
  { icon: Heart, title: 'Women & the power to shape tomorrow', text: 'Women in every role and generation: mothers, daughters, scientists, farmers, artists, entrepreneurs, conservationists, builders and leaders.' },
  { icon: Users, title: 'People, culture & creativity', text: 'The voices, knowledge, languages, heritage, food, music, ideas and contemporary creativity of a diverse continent.' },
  { icon: Globe2, title: 'Enterprise & shared possibility', text: 'Tourism, innovation, investment, local enterprise and opportunities that can turn attention into lasting value.' },
];

export function FoundingManifestoPage() {
  return <article className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-[#080d09] text-white">
      <img src={migrationImage} alt="Wildebeest moving across the vast Serengeti–Mara landscape" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,8,5,.88),rgba(4,8,5,.34)),linear-gradient(0deg,rgba(4,8,5,.88),transparent_78%)]"/>
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 sm:px-10 lg:px-16 lg:pb-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#f0d38b] sm:text-xs">A founding declaration · AFRICA SPECTACLE</p>
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-[100px]">What if the world<br/>came together for<br/><span className="spectacle-gold-text">something greater?</span></h1>
        <p className="mt-7 max-w-2xl font-serif text-xl leading-relaxed text-white/90 sm:text-2xl">One continent. A thousand worlds. Infinite wonders. A shared invitation to witness the living planet.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[linear-gradient(115deg,#9b6c20,#f4dc91_48%,#c29437)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#11150e]">Explore the 2027 calendar <ArrowUpRight className="h-4 w-4"/></Link><Link to="/participate" className="inline-flex items-center border border-white/55 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white hover:border-[#f4dc91] hover:text-[#f4dc91]">Be part of the movement</Link></div>
      </div>
    </section>

    <section className="mx-auto max-w-5xl px-5 py-20 sm:px-10 lg:py-28">
      <p className="spectacle-eyebrow">A question for the world</p>
      <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">The world knows how to gather for a great spectacle. <span className="text-[#98702c]">What could bring us together for our shared home?</span></h2>
      <div className="mt-10 grid gap-8 text-base leading-[1.9] text-[#4c5046] md:grid-cols-2">
        <p>Every four years, the Olympic Games invite nations to meet through human excellence. The FIFA World Cup turns football into a language shared across borders. The World Rally Championship carries the drama of speed and skill across landscapes. Marathons bring ordinary people and elite athletes together, one stride at a time.</p>
        <p>These gatherings show what happens when a compelling idea captures the imagination of the world. They create rituals, memories, belonging and moments that cross language. They remind us that people everywhere want something meaningful to be part of.</p>
      </div>
      <p className="mt-10 border-l-2 border-[#b68b37] pl-6 font-serif text-3xl leading-snug text-[#182016] sm:text-4xl">Africa, too, can invite the world to gather—not around a competition, but around wonder, life, culture and our common future.</p>
    </section>

    <section className="grid min-h-[520px] bg-[#101810] text-[#f7f0df] lg:grid-cols-2">
      <ManifestoImage src={migrationImage} alt="A vast moving herd across the African plains" caption="The Great Migration · A shared Serengeti–Mara ecosystem" className="min-h-[360px] lg:min-h-[620px]"/>
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
        <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">A planet alive with wonder</p>
        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">Not a stage built by us. A wonder already in motion.</h2>
        <p className="mt-7 text-sm leading-[1.9] text-white/75">Across the plains of Tanzania and Kenya, immense herds move through the connected Serengeti–Mara ecosystem in an ancient rhythm shaped by rain, grass, water and survival. The Great Migration is not a performance scheduled for an audience. It is life unfolding on its own terms.</p>
        <p className="mt-5 text-sm leading-[1.9] text-white/75">It asks us to look beyond borders, to respect the living systems that sustain us, and to understand that nature's greatest stories cannot be owned, staged or guaranteed. We can only approach them with humility, care and wonder.</p>
        <Link to="/migration" className="mt-8 inline-flex items-center gap-3 self-start border-b border-[#d9b65e] pb-2 text-xs font-bold uppercase tracking-[.16em] text-[#f0d38b]">Discover the migration <ArrowUpRight className="h-4 w-4"/></Link>
      </div>
    </section>

    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div><p className="spectacle-eyebrow">The women of our world</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">To the women who help make the world a home for humanity.</h2></div>
        <div className="space-y-5 text-base leading-[1.9] text-[#55564c]"><p>We honour women across nations, generations and walks of life. We honour mothers whose love, labour and care sustain families and communities. We honour daughters, teachers, farmers, artists, scientists, entrepreneurs, conservationists, workers, innovators and leaders whose ideas and actions shape the world.</p><p>We do not define women by a single role. We celebrate their dignity, freedom, knowledge, courage, creativity, leadership and contribution—and the right of every woman to shape her own future.</p><p>This is a dedication to women as a force in the story of humanity: not a footnote, not a symbol, but makers of the present and architects of what comes next.</p><Link to="/motherland" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#75551f]">Read the Motherland dedication <ArrowUpRight className="h-4 w-4"/></Link></div>
      </div>
      <ManifestoImage src={womenImage} alt="A Maasai woman wearing traditional beadwork" caption="A portrait from the AFRICA SPECTACLE visual story collection" className="mt-12 h-[360px] sm:h-[540px]"/>
    </section>

    <section className="bg-[#e9dfca] px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="spectacle-eyebrow">A continent of many worlds</p><h2 className="mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">Africa is not one story. It is a thousand worlds, living side by side.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{PRINCIPLES.map(({icon:Icon,title,text})=><article key={title} className="border border-[#c9b98f] bg-[#f8f3e9] p-6"><Icon className="h-6 w-6 text-[#98702c]"/><h3 className="mt-5 font-serif text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#5b5a50]">{text}</p></article>)}</div>
        <div className="mt-12 grid gap-5 md:grid-cols-2"><ManifestoImage src={peopleImage} alt="Portrait celebrating African people and creativity" caption="People, identity and contemporary African stories" className="h-[340px]"/><ManifestoImage src={fallsImage} alt="The immense waters of Victoria Falls" caption="Victoria Falls · One of the continent's extraordinary natural landmarks" className="h-[340px]"/></div>
      </div>
    </section>

    <section className="mx-auto max-w-5xl px-5 py-20 sm:px-10 lg:py-28">
      <p className="spectacle-eyebrow">A change in who tells the story</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">Africa must be seen, heard and experienced through the confidence of its own people.</h2>
      <div className="mt-9 space-y-6 text-base leading-[1.95] text-[#505248]"><p>Across the world, storytellers are helping audiences see Africa with fresh eyes. The work of creators such as Wode Maya has shown the power of curiosity, movement and direct human connection: visiting places, meeting people, asking questions and sharing stories that challenge narrow assumptions about the continent.</p><p>That spirit matters. The story of Africa is not a story that others alone should tell. It belongs to the people who live it, build it, protect it, question it and imagine its future. The world is welcome—not as the owner of the story, but as a guest invited to listen, learn, experience and build relationships.</p><p>AFRICA SPECTACLE takes inspiration from this widening movement of African storytelling and seeks to turn attention into a shared, living experience: a platform where the world can meet the continent beyond headlines and stereotypes.</p></div>
    </section>

    <section className="bg-[#0b120c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl"><p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e5c579]">One shared home</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">We are not visitors to the planet. We are part of it.</h2><p className="mt-8 max-w-4xl text-lg leading-[1.9] text-white/80">We are its sons and daughters. We breathe the same air, depend on the same natural systems and inherit a future that no border can contain. Our languages and cultures may differ; our lives remain connected. When we protect nature, honour people and make room for one another, we protect the conditions that make human life possible.</p><p className="mt-7 max-w-4xl font-serif text-2xl leading-relaxed text-[#f1d58b] sm:text-3xl">The invitation is not simply to see Africa. It is to rediscover what we share.</p></div>
    </section>

    <section className="relative isolate overflow-hidden bg-[#f6f0e4] px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl text-center"><p className="spectacle-eyebrow">The founding commitment</p><h2 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">This is <span className="spectacle-gold-text">AFRICA SPECTACLE.</span></h2><p className="mx-auto mt-7 max-w-3xl font-serif text-2xl leading-relaxed text-[#34392f] sm:text-3xl">A global platform to celebrate nature, people, culture, enterprise and our shared humanity.</p><p className="mx-auto mt-7 max-w-3xl text-sm leading-relaxed text-[#626054]">Kenya is the permanent founding home. The inaugural expression takes place in 2027, with the Great Migration as its central natural story and Kenya's wider wonders as an invitation to discover more. The first chapter belongs to a much longer journey across Africa.</p><div className="mt-10 flex flex-wrap justify-center gap-3"><Link to="/calendar" className="inline-flex items-center gap-3 bg-[#172116] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#f6e4b4] hover:bg-[#263526]">Kenya 2027 calendar <ArrowUpRight className="h-4 w-4"/></Link><Link to="/experience" className="inline-flex items-center gap-3 border border-[#9c792f] px-7 py-4 text-xs font-extrabold uppercase tracking-[.15em] text-[#684d1e]">Explore the experience <ArrowUpRight className="h-4 w-4"/></Link></div><div className="mt-12 flex items-center justify-center gap-3 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#80632c]"><Sparkles className="h-4 w-4"/> The World Comes to Witness Africa</div></div>
    </section>
  </article>;
}
