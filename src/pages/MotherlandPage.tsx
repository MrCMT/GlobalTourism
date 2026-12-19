import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const storageImage = (path: string) =>
  `https://sxjtwgwcxusxebweapod.supabase.co/storage/v1/object/public/gkme-public-media/motherland/${path}`;

const images = {
  matriarch: storageImage('mothers.jpeg'),
  generations: storageImage('generations.webp'),
  culture: storageImage('culture.webp'),
  builders: storageImage('builders.webp'),
  future: storageImage('tomorrow.webp'),
  humanity: storageImage('humanity.webp'),
  nature: storageImage('nature.jpeg'),
};

const chapters = [
  { id: 'beginning', number: '01', title: 'The First Home' },
  { id: 'generations', number: '02', title: 'Wisdom Across Generations' },
  { id: 'culture', number: '03', title: 'Worlds We Carry' },
  { id: 'builders', number: '04', title: 'The Work That Shapes Life' },
  { id: 'tomorrow', number: '05', title: 'The Future We Make' },
  { id: 'humanity', number: '06', title: 'Women of One Humanity' },
];

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`text-[10px] font-bold uppercase tracking-[.24em] sm:text-xs ${light ? 'text-[#ebaFA4]' : 'text-[#8b6b36]'}`}>{children}</p>;
}

function ChapterHeading({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return (
    <div className={`mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] ${light ? 'text-[#ebaFA4]' : 'text-[#8b6b36]'}`}>
      <span>{number}</span><span className="h-px w-10 bg-current opacity-60" /><span className={light ? 'text-white/65' : 'text-[#71654f]'}>{title}</span>
    </div>
  );
}

function EditorialImage({ src, alt, className = '', position = 'center' }: { src: string; alt: string; className?: string; position?: string }) {
  return (
    <figure className={`relative isolate overflow-hidden bg-[#171b16] ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: position }} />
    </figure>
  );
}

function ChapterProgress() {
  const [active, setActive] = useState('beginning');

  useEffect(() => {
    const nodes = chapters.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-18% 0px -58% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Motherland story chapters" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-white/15 bg-[#10130f]/80 px-3 py-4 backdrop-blur-md md:flex">
      {chapters.map((chapter) => (
        <a key={chapter.id} href={`#${chapter.id}`} aria-label={chapter.title} aria-current={active === chapter.id ? 'step' : undefined} title={chapter.title} className={`block h-2.5 w-2.5 rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7c985] ${active === chapter.id ? 'bg-[#ebaFA4] ring-4 ring-[#ebaFA4]/20' : 'bg-white/40 hover:bg-white/90'}`} />
      ))}
    </nav>
  );
}

export function MotherlandPage() {
  return (
    <article className="motherland-page overflow-hidden bg-[#f2ecdf] text-[#20231d]">
      <ChapterProgress />

      <section id="beginning" className="scroll-mt-20 grid min-h-[min(780px,calc(100svh-80px))] bg-[#3a1d3f] text-white lg:grid-cols-[.92fr_1.08fr]">
        <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-12 sm:py-20 lg:px-16 xl:px-24">
          <Eyebrow light>AFRICA SPECTACLE · A GLOBAL EDITORIAL PROPERTY</Eyebrow>
          <h1 className="mt-7 font-serif text-[clamp(4rem,9vw,8rem)] leading-[.82] tracking-[-.055em]">MOTHER<span className="spectacle-gold-text">LAND</span></h1>
          <p className="mt-8 max-w-xl font-serif text-2xl leading-snug text-white sm:text-3xl lg:text-[2.55rem]">A world shaped by women.</p>
          <p className="mt-6 max-w-xl text-base leading-[1.9] text-white/75 sm:text-lg">A tribute to the women who give, guide and sustain life; who carry memory, create culture, do the work that holds communities together, and shape futures across every part of the world.</p>
          <p className="mt-7 max-w-lg border-l border-[#ebaFA4] pl-5 font-serif text-xl leading-relaxed text-[#f7d9d4] sm:text-2xl">Mother Nature. Motherland. Humanity.</p>
          <a href="#generations" className="mt-9 inline-flex w-fit items-center gap-3 border border-[#ebaFA4]/75 bg-[#ebaFA4] px-6 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#17170f] transition hover:bg-[#f7d9d4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Enter the story <ArrowDown className="h-4 w-4" /></a>
          <p className="mt-12 text-[10px] uppercase tracking-[.2em] text-white/45">A living tribute · Across generations · Across humanity</p>
        </div>
        <div className="relative min-h-[430px] overflow-hidden bg-[#27291f] sm:min-h-[580px] lg:min-h-[720px]">
          <EditorialImage src={images.matriarch} alt="An elder woman whose presence evokes the wisdom and continuity of generations" className="absolute inset-0 h-full w-full" position="center 35%" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3a1d3f]/65 via-transparent to-[#101810]/10 lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#3a1d3f]/35" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 sm:bottom-9 sm:left-9 sm:right-9">
            <p className="max-w-xs font-serif text-xl leading-snug text-white drop-shadow sm:text-2xl">The wisdom of a lifetime. The beginning of many.</p>
            <span className="hidden text-[9px] font-bold uppercase tracking-[.2em] text-white/70 sm:block">The elder · The origin · The inheritance</span>
          </div>
        </div>
      </section>

      <section className="bg-[#e9e0ce] px-5 py-12 sm:px-10 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><Eyebrow>A living inheritance</Eyebrow><h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">Not one woman’s story. A world of women.</h2></div>
          <div className="space-y-4 text-base leading-[1.9] text-[#5d594f]">
            <p>There is no single way to be a woman, no single culture to represent, and no one image that can hold the breadth of women’s lives. MOTHERLAND honours that breadth: the intimate and the public, the ordinary and the extraordinary, the inherited and the newly imagined.</p>
            <p>Motherhood is one profound part of this story, but it does not define every woman. We honour mothers and grandmothers, women who are not mothers, women who cannot be, and women whose care, leadership, friendship, work or creativity changes the lives around them.</p>
          </div>
        </div>
      </section>

      <section id="generations" className="scroll-mt-20 grid bg-[#2d1a32] text-[#f5efdf] lg:grid-cols-[1.02fr_.98fr]">
        <EditorialImage src={images.generations} alt="Women of different generations sharing time and knowledge" className="min-h-[360px] sm:min-h-[520px] lg:min-h-[680px]" position="center" />
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterHeading number="02" title="Wisdom Across Generations" light />
          <h2 className="font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">We are shaped by those who came before us.</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-white/75">
            <p>Before knowledge enters a book, it is lived. Before a language is recorded, it is spoken. Before a child finds their way, someone may have walked beside them.</p>
            <p>Grandmothers, mothers, aunties, sisters, guardians, teachers, mentors and elders carry memory in different ways. Their influence may be quiet or public, within a family or across an entire community.</p>
            <p>Age is not an ending to the story. It can bring perspective, authority, humour, invention and a wisdom that only time can make possible.</p>
          </div>
          <p className="mt-9 border-t border-white/15 pt-6 font-serif text-2xl text-[#f7d9d4]">A lifetime of experience is part of humanity’s inheritance.</p>
        </div>
      </section>

      <section id="culture" className="scroll-mt-20 bg-[#f2ecdf] px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="03" title="Worlds We Carry" />
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <h2 className="max-w-4xl font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">Every culture is alive with women’s knowledge and imagination.</h2>
            <p className="max-w-xl text-base leading-[1.9] text-[#5a554a] sm:text-lg">Languages, food, music, faith, design, craft, science, memory and celebration are not museum pieces. They are living expressions, shaped by women who preserve what matters and make room for what comes next.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <EditorialImage src={images.culture} alt="A woman engaged in a creative or cultural practice" className="min-h-[320px] aspect-[16/10] lg:aspect-auto lg:min-h-[560px]" />
            <div className="flex flex-col justify-center bg-[#e6dcc8] p-7 sm:p-10">
              <Eyebrow>Living knowledge</Eyebrow>
              <p className="mt-5 font-serif text-3xl leading-relaxed text-[#26281f] sm:text-4xl">What we inherit is not only what we remember. It is what we choose to renew.</p>
              <p className="mt-6 text-base leading-[1.9] text-[#5d594f]">From community traditions to contemporary art, from local languages to global ideas, women are authors of culture—not simply its custodians.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="builders" className="scroll-mt-20 bg-[#171b14] px-5 py-16 text-[#f5efdf] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="04" title="The Work That Shapes Life" light />
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <h2 className="max-w-4xl font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">The world is held together by work we do not always see.</h2>
            <p className="max-w-xl text-base leading-[1.9] text-white/70 sm:text-lg">Women grow food, care for families, teach, heal, research, build businesses, lead institutions, make art, organise communities and advance industries. Their contribution is found in paid and unpaid work, in public leadership and in the daily labour that sustains life.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_.9fr_1fr]">
            <EditorialImage src={images.builders} alt="Women contributing to work, production or agriculture" className="aspect-[5/4]" />
            <EditorialImage src={images.humanity} alt="Women contributing knowledge and expertise" className="aspect-[5/4]" />
            <div className="flex flex-col justify-center border border-white/15 bg-white/[.04] p-7 sm:p-8">
              <Eyebrow light>Recognition</Eyebrow>
              <p className="mt-4 font-serif text-2xl leading-relaxed text-white sm:text-3xl">Contribution deserves to be seen. Leadership deserves to be recognised.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="tomorrow" className="scroll-mt-20 grid bg-[#e9e0ce] lg:grid-cols-[.95fr_1.05fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterHeading number="05" title="The Future We Make" />
          <h2 className="font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">The future changes when every voice has room to shape it.</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-[#5a554a]">
            <p>In classrooms, laboratories, farms, studios, workshops, public institutions and boardrooms, women and girls are asking new questions and creating new possibilities.</p>
            <p>They are advancing knowledge, protecting ecosystems, developing technology, building enterprises, shaping policy and opening pathways that were closed to earlier generations.</p>
            <p>Progress is not complete when women are merely present. It grows when women have agency, opportunity, safety, resources and the power to influence decisions.</p>
          </div>
          <p className="mt-9 border-t border-[#d7b5b0] pt-6 font-serif text-2xl text-[#6f456f]">A future worthy of all of us must be shaped by all of us.</p>
        </div>
        <EditorialImage src={images.future} alt="A woman looking toward new possibilities and the future" className="min-h-[360px] sm:min-h-[520px] lg:min-h-[680px]" position="center" />
      </section>

      <section id="humanity" className="scroll-mt-20 bg-[#f7f2e8] px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <ChapterHeading number="06" title="Women of One Humanity" />
          <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-end">
            <h2 className="font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">Many lives. Many worlds. Equal human dignity.</h2>
            <div className="space-y-5 text-base leading-[1.9] text-[#5a554a] sm:text-lg">
              <p>Across Africa, Asia, Europe, the Americas, Oceania and every community between, women live different histories and make different choices. Their stories should never be reduced to one image, one role, one age or one experience.</p>
              <p>MOTHERLAND will make room for women across generations, cultures, abilities, professions and circumstances: rural and urban, celebrated and unsung, young and old, visible and too often overlooked.</p>
              <p>We will tell these stories with context, consent and respect—letting women appear as full human beings, not symbols selected to fill a frame.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <EditorialImage src={images.nature} alt="The natural world that connects human life and generations" className="min-h-[300px] aspect-[16/9] lg:aspect-auto lg:min-h-[480px]" />
            <div className="flex flex-col justify-center bg-[#e9e0ce] p-7 sm:p-10">
              <Eyebrow>Our editorial promise</Eyebrow>
              <p className="mt-5 font-serif text-3xl leading-relaxed text-[#26281f] sm:text-4xl">No single face can represent all women. Every woman deserves to be seen in her own truth.</p>
              <p className="mt-6 text-base leading-[1.9] text-[#5d594f]">We will seek stories that are specific, self-defined and responsibly represented. We will not confuse visibility with voice, or representation with permission to speak for someone.</p>
            </div>
          </div>
          <p className="mt-12 text-center font-serif text-3xl leading-tight text-[#705528] sm:text-4xl">Different journeys. Shared humanity. A world made richer by women.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#090e0a] px-5 py-20 text-center text-[#f7f0df] sm:px-10 lg:py-32">
        <EditorialImage src={images.nature} alt="" className="absolute inset-0 -z-20 h-full w-full opacity-20" />
        <div className="absolute inset-0 -z-10 bg-[#090e0a]/85" />
        <div className="mx-auto max-w-5xl">
          <Eyebrow light>A tribute across generations and borders</Eyebrow>
          <h2 className="mt-7 font-serif text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">To the women who came before.<br />To the women shaping today.<br /><span className="spectacle-gold-text">To the women imagining tomorrow.</span></h2>
          <p className="mx-auto mt-9 max-w-3xl text-base leading-[1.9] text-white/75 sm:text-lg">We honour the lives that shaped us, the work that sustains us and the possibilities still waiting to be made real. This is not the story of one woman, one nation or one generation. It is a continuing human story.</p>
          <p className="mt-10 font-serif text-2xl uppercase tracking-[.08em] text-[#ebaFA4] sm:text-3xl">We see you. We honour you.</p>
          <div className="mx-auto mt-12 h-px max-w-xs bg-gradient-to-r from-transparent via-[#ebaFA4] to-transparent" />
          <p className="mt-8 text-sm font-bold uppercase tracking-[.18em] text-white/65">Mother Nature · Motherland · Humanity</p>
          <p className="mt-8 text-[10px] font-bold uppercase tracking-[.3em] text-[#ebaFA4]">MOTHERLAND · AFRICA SPECTACLE</p>
          <Link to="/" className="mt-10 inline-flex items-center gap-3 border border-[#ebaFA4]/70 px-6 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#f7d9d4] transition hover:bg-[#ebaFA4] hover:text-[#17170f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Return to AFRICA SPECTACLE <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <aside className="bg-[#e9e0ce] px-5 py-6 text-center text-xs leading-relaxed text-[#706858] sm:px-10">
        <p className="mx-auto max-w-4xl">MOTHERLAND is a global editorial property. Stories and images will be selected with attention to context, informed consent, dignity and the rights of the people represented. Photography should reflect the real people and stories being told, with appropriate permissions secured before publication or campaign use.</p>
      </aside>
    </article>
  );
}
