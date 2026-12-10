import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const images = {
  hero: 'https://images.unsplash.com/photo-1761124739046-fa01930fd5fb?auto=format&fit=crop&w=2400&q=88',
  generations: 'https://images.unsplash.com/photo-1708592190055-b9a311e4fcd0?auto=format&fit=crop&w=1800&q=88',
  culture: 'https://images.unsplash.com/photo-1528466829416-7c2576152a09?auto=format&fit=crop&w=1800&q=88',
  builders: 'https://images.unsplash.com/photo-1707811179851-c1f93698ad46?auto=format&fit=crop&w=1800&q=88',
  future: 'https://images.unsplash.com/photo-1766297246958-b6ca17b56fb7?auto=format&fit=crop&w=1800&q=88',
  science: 'https://images.unsplash.com/photo-1655814563963-0fe0a7d6c279?auto=format&fit=crop&w=1800&q=88',
  nature: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=88',
};

const chapters = [
  { id: 'beginning', number: '01', title: 'The Beginning of Life', line: 'Before we became who we are, someone helped us become.' },
  { id: 'generations', number: '02', title: 'The Keepers of Generations', line: 'We carry the people who carried us.' },
  { id: 'culture', number: '03', title: 'The Keepers of Culture', line: 'We inherit more than names. We inherit worlds.' },
  { id: 'builders', number: '04', title: 'The Builders of Nations', line: 'The hands that build the future are already at work.' },
  { id: 'tomorrow', number: '05', title: 'The Architects of Tomorrow', line: 'What becomes possible when every woman can shape the future?' },
  { id: 'humanity', number: '06', title: 'The Women of One Humanity', line: 'Different roots. Different journeys. One human family.' },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#d6b36c] sm:text-xs">{children}</p>;
}

function ChapterHeading({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return (
    <div className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#bd9148]">
      <span>{number}</span><span className="h-px w-10 bg-current opacity-60" /><span className={light ? 'text-white/65' : 'text-[#71654f]'}>{title}</span>
    </div>
  );
}

function EditorialImage({ src, alt, credit, className = '' }: { src: string; alt: string; credit?: string; className?: string }) {
  return (
    <figure className={`group relative isolate overflow-hidden bg-[#191a15] ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      {credit && <figcaption className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-8 text-[9px] tracking-wide text-white/70">{credit}</figcaption>}
    </figure>
  );
}

function ChapterProgress() {
  const [active, setActive] = useState('beginning');

  useEffect(() => {
    const nodes = chapters.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-18% 0px -58% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Story progress" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-white/15 bg-[#10130f]/70 px-2.5 py-4 backdrop-blur-md md:flex">
      {chapters.map((chapter) => (
        <a key={chapter.id} href={`#${chapter.id}`} aria-label={chapter.title} aria-current={active === chapter.id ? 'step' : undefined} title={chapter.title} className={`block h-2 w-2 rounded-full transition-all duration-300 ${active === chapter.id ? 'scale-125 bg-[#e4c27b] ring-4 ring-[#e4c27b]/20' : 'bg-white/35 hover:bg-white/80'}`} />
      ))}
    </nav>
  );
}

export function MotherlandPage() {
  return (
    <article className="motherland-page overflow-hidden bg-[#f1eadb] text-[#211f19]">
      <ChapterProgress />

      <section id="beginning" className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#10140f] text-white sm:min-h-[94svh]">
        <img src={images.hero} alt="Women gathered together in an outdoor setting" fetchPriority="high" decoding="async" className="absolute inset-0 -z-30 h-full w-full object-cover object-[center_38%]" />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(8,11,8,.88)_0%,rgba(8,11,8,.56)_42%,rgba(8,11,8,.08)_100%),linear-gradient(0deg,rgba(8,11,8,.88)_0%,rgba(8,11,8,.12)_68%)]" />
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] border-l border-[#d4b16c]/25 lg:block">
          <div className="grid h-full grid-cols-2 grid-rows-2 gap-px opacity-80">
            <EditorialImage src={images.generations} alt="Women working together outdoors" className="row-span-2 min-h-0" />
            <EditorialImage src={images.science} alt="A woman working in a scientific setting" className="min-h-0" />
            <EditorialImage src={images.culture} alt="A woman artisan at work" className="min-h-0" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#10140f]/75" />
        </div>
        <div className="mx-auto w-full max-w-[1480px] px-5 pb-16 pt-32 sm:px-10 lg:px-16 lg:pb-24">
          <div className="max-w-4xl">
            <Eyebrow>AFRICA SPECTACLE PRESENTS · A GLOBAL TRIBUTE</Eyebrow>
            <h1 className="mt-6 font-serif text-[clamp(4.5rem,12vw,10.5rem)] leading-[.78] tracking-[-.055em]">MOTHER<span className="spectacle-gold-text">LAND</span></h1>
            <p className="mt-8 max-w-3xl font-serif text-2xl leading-snug text-white/95 sm:text-3xl lg:text-4xl">The Women Who Birth, Nurture and Build Nations.</p>
            <p className="mt-6 max-w-2xl text-sm leading-[1.85] text-white/78 sm:text-base">To the woman who gave us life. To the woman who raised us. To the woman who taught us. To the woman who stood when others could not. To every woman who imagined what did not yet exist, built what others thought impossible, and opened doors for generations she might never meet.</p>
            <p className="mt-6 font-serif text-xl text-[#f2d58d] sm:text-2xl">Before the world knew us, someone believed in us.</p>
            <a href="#generations" className="mt-9 inline-flex items-center gap-3 border border-[#e5c47e]/75 bg-[#d0a34d] px-6 py-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#17170f] transition hover:bg-[#f0d99f]">Enter the story <ArrowDown className="h-4 w-4" /></a>
          </div>
          <div className="mt-14 flex items-center gap-4 text-[9px] uppercase tracking-[.22em] text-white/55"><span className="h-px w-12 bg-[#d6b36c]" />Mother Nature · Motherland · Humanity</div>
        </div>
        <a href="#generations" aria-label="Scroll to the story" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/35 p-3 text-white/80 transition hover:border-[#e5c47e] hover:text-[#e5c47e] sm:block"><ArrowDown className="h-5 w-5" /></a>
      </section>

      <section className="relative bg-[#171b14] px-5 py-10 text-[#f5eddd] sm:px-10 lg:py-14">
        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><Eyebrow>A living inheritance</Eyebrow><h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Mother Nature. Motherland. Humanity.</h2></div>
          <p className="max-w-3xl text-sm leading-[1.9] text-white/70 sm:text-base">Mother Nature gives us a world. Motherland honours the women who nurture, teach, cultivate, invent, create and build. Humanity carries the responsibility forward. This is the thread that connects every story in MOTHERLAND—and every generation that follows.</p>
        </div>
      </section>

      <section id="generations" className="scroll-mt-20 grid bg-[#111710] text-[#f5efdf] lg:grid-cols-[1.05fr_.95fr]">
        <EditorialImage src={images.generations} alt="Women of different generations sharing knowledge and time together" className="min-h-[360px] sm:min-h-[520px] lg:min-h-[690px]" />
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterHeading number="02" title="The Keepers of Generations" light />
          <h2 className="font-serif text-5xl leading-[1.02] sm:text-6xl">We carry the people who carried us.</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-white/75">
            <p>Before a language is written down, someone speaks it. Before a skill becomes a profession, someone teaches it. Before a tradition becomes part of a culture, someone keeps it alive.</p>
            <p>Across generations, women have carried stories, songs, values, practical knowledge and the wisdom of experience. Some are mothers and grandmothers. Others are adoptive and foster mothers, caregivers, teachers, mentors and women who guide people beyond their own families.</p>
            <p>A generation does not begin from nothing. It stands upon the care, courage and wisdom of those who came before.</p>
          </div>
          <p className="mt-9 border-t border-white/15 pt-6 font-serif text-2xl text-[#f0d58e]">Some of the greatest things we inherit are never written down.</p>
        </div>
      </section>

      <section id="culture" className="scroll-mt-20 bg-[#e9e0ce] px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="03" title="The Keepers of Culture" />
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <h2 className="max-w-4xl font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">We inherit more than names. We inherit worlds.</h2>
            <p className="max-w-xl text-base leading-[1.9] text-[#5a554a] sm:text-lg">Culture lives in what people remember, make, speak, cook, sing, teach, celebrate and pass on. Women have helped keep these living worlds in motion—not as relics of the past, but as creators of what culture becomes next.</p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
            <EditorialImage src={images.culture} alt="A woman creating a handmade work in her craft practice" className="aspect-[16/10] lg:aspect-auto lg:min-h-[510px]" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex flex-col justify-center bg-[#171b14] p-7 text-[#f4eddf] sm:p-9"><Eyebrow>Living memory</Eyebrow><p className="mt-4 font-serif text-2xl leading-relaxed sm:text-3xl">Languages. Music. Food. Design. Craft. Stories. Knowledge.</p><p className="mt-5 text-sm leading-[1.8] text-white/65">From family kitchens to studios, from community gatherings to universities, culture is made and remade every day.</p></div>
              <EditorialImage src={images.hero} alt="Women gathered in a shared community moment" className="min-h-[210px]" />
            </div>
          </div>
          <p className="mt-10 max-w-3xl font-serif text-2xl leading-relaxed text-[#765b2c] sm:text-3xl">The past lives in what we pass forward. The future begins with what we choose to preserve—and what we dare to create.</p>
        </div>
      </section>

      <section id="builders" className="scroll-mt-20 bg-[#171b14] px-5 py-16 text-[#f5efdf] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="04" title="The Builders of Nations" light />
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <h2 className="max-w-4xl font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">The hands that build the future are already at work.</h2>
            <p className="max-w-xl text-base leading-[1.9] text-white/70 sm:text-lg">Look closely at the foundations of every society. Women are growing food, educating children, caring for the sick, advancing science, creating art, building companies, developing industries and leading institutions. Their work is not peripheral to progress. It is part of its foundation.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <EditorialImage src={images.builders} alt="Women contributing to food production and agriculture" className="aspect-[5/4]" />
            <EditorialImage src={images.science} alt="A woman working with scientific equipment" className="aspect-[5/4]" />
            <EditorialImage src={images.culture} alt="A woman artisan shaping a creative work" className="aspect-[5/4]" />
          </div>
          <p className="mt-10 font-serif text-2xl leading-relaxed text-[#f0d58e] sm:text-3xl">The strength of a nation is also found in the women who build it.</p>
        </div>
      </section>

      <section id="tomorrow" className="scroll-mt-20 grid bg-[#e9e0ce] lg:grid-cols-[.95fr_1.05fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterHeading number="05" title="The Architects of Tomorrow" />
          <h2 className="font-serif text-5xl leading-[1.02] sm:text-6xl">What becomes possible when every woman can shape the future?</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-[#5a554a]">
            <p>In classrooms, laboratories, farms, studios, workshops and boardrooms, women and girls are asking new questions, testing new ideas and building solutions to challenges that matter.</p>
            <p>They are entering fields once closed to them, creating enterprises, advancing technology, protecting ecosystems, shaping policy and imagining possibilities that previous generations were denied.</p>
            <p>The future is not something we wait for. It is something we build—and more voices must have the opportunity to shape it.</p>
          </div>
          <p className="mt-9 border-t border-[#b9a98b] pt-6 font-serif text-2xl text-[#765b2c]">The future changes when more voices help shape it.</p>
        </div>
        <EditorialImage src={images.future} alt="A young woman focused on work that will shape the future" className="min-h-[360px] sm:min-h-[520px] lg:min-h-[690px]" />
      </section>

      <section id="humanity" className="scroll-mt-20 bg-[#f1eadb] px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="06" title="The Women of One Humanity" />
          <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-end">
            <h2 className="font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">Different roots. Different journeys. One human family.</h2>
            <div className="space-y-5 text-base leading-[1.9] text-[#5a554a] sm:text-lg">
              <p>Across Africa, Asia, Europe, the Americas and Oceania, women live different lives, speak different languages, carry different histories and imagine different futures.</p>
              <p>There is no single image that can represent them all. Their stories deserve to be seen in their own complexity: as individuals, contributors, leaders, creators, carers and human beings with their own hopes and choices.</p>
              <p>We honour the differences. We recognise the shared humanity.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <EditorialImage src={images.hero} alt="A group of women sharing a moment together" className="aspect-[4/5]" />
            <EditorialImage src={images.culture} alt="A woman expressing creativity through craft" className="aspect-[4/5]" />
            <EditorialImage src={images.science} alt="A woman working in a scientific environment" className="aspect-[4/5]" />
            <EditorialImage src={images.future} alt="A woman looking toward new possibilities" className="aspect-[4/5]" />
          </div>
          <p className="mt-12 text-center font-serif text-3xl leading-tight text-[#705528] sm:text-4xl">Every woman has a story. Every story deserves dignity.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#090e0a] px-5 py-20 text-center text-[#f7f0df] sm:px-10 lg:py-32">
        <img src={images.nature} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-[#090e0a]/75" />
        <div className="mx-auto max-w-5xl">
          <Eyebrow>A dedication to the women who shaped our world</Eyebrow>
          <h2 className="mt-7 font-serif text-5xl leading-[1.04] sm:text-7xl">To those who gave us life.<br />To those who nurtured us.<br /><span className="spectacle-gold-text">To those who built, imagined and led.</span></h2>
          <p className="mx-auto mt-9 max-w-3xl text-base leading-[1.9] text-white/75 sm:text-lg">We honour those who came before us. We celebrate those who walk beside us. And we commit to building a world worthy of those who come after us.</p>
          <p className="mt-10 font-serif text-2xl uppercase tracking-[.08em] text-[#f2d58d] sm:text-3xl">We honour you.</p>
          <div className="mx-auto mt-12 h-px max-w-xs bg-gradient-to-r from-transparent via-[#d7ad46] to-transparent" />
          <p className="mt-8 text-sm font-bold uppercase tracking-[.18em] text-white/65">We are all sons and daughters of this planet.</p>
          <p className="mt-8 text-[10px] font-bold uppercase tracking-[.3em] text-[#f2d58d]">MOTHERLAND · AFRICA SPECTACLE</p>
          <p className="mt-3 font-serif text-xl text-white/70">The World Comes to Witness Africa.</p>
          <Link to="/" className="mt-10 inline-flex items-center gap-3 border border-[#d7ad46]/70 px-6 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#f3dfaa] transition hover:bg-[#d7ad46] hover:text-[#17170f]">Return to AFRICA SPECTACLE <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <aside className="bg-[#e9e0ce] px-5 py-6 text-center text-[10px] leading-relaxed text-[#706858] sm:px-10">
        <p className="mx-auto max-w-4xl">Photography is illustrative editorial imagery and does not claim to depict the specific people or stories described. Image availability and licence terms can change; confirm the current licence and any required model, property or third-party permissions before paid campaign use.</p>
      </aside>
    </article>
  );
}
