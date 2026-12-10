import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const images = {
  hero: 'https://images.unsplash.com/photo-1761124739046-fa01930fd5fb?auto=format&fit=crop&w=2400&q=85',
  nature: 'https://images.unsplash.com/photo-1707811179851-c1f93698ad46?auto=format&fit=crop&w=1800&q=82',
  generations: 'https://images.unsplash.com/photo-1761124739046-fa01930fd5fb?auto=format&fit=crop&w=1800&q=82',
  builders: 'https://images.unsplash.com/photo-1708592190055-b9a311e4fcd0?auto=format&fit=crop&w=1800&q=82',
  craft: 'https://images.unsplash.com/photo-1528466829416-7c2576152a09?auto=format&fit=crop&w=1800&q=82',
  future: 'https://images.unsplash.com/photo-1766297246958-b6ca17b56fb7?auto=format&fit=crop&w=1800&q=82',
  science: 'https://images.unsplash.com/photo-1655814563963-0fe0a7d6c279?auto=format&fit=crop&w=1800&q=82',
};

const chapters = [
  { id: 'beginning', number: '01', title: 'The Beginning of Life', short: 'The story begins with her.' },
  { id: 'inheritance', number: '02', title: 'Mother Nature. Motherland. Humanity.', short: 'Three dimensions of one extraordinary inheritance.' },
  { id: 'generations', number: '03', title: 'The Keepers of Generations', short: 'Some legacies are carried in the heart.' },
  { id: 'builders', number: '04', title: 'The Builders of Nations', short: 'Nations are built by the hands, minds and courage of women.' },
  { id: 'tomorrow', number: '05', title: 'The Architects of Tomorrow', short: 'The future is already taking shape.' },
  { id: 'humanity', number: '06', title: 'One Humanity. Countless Stories.', short: 'Every woman has a story. Every story deserves dignity.' },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#b68b37] sm:text-xs">{children}</p>;
}

function ChapterLabel({ number, title }: { number: string; title: string }) {
  return <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#a77c2e]"><span>{number}</span><span className="h-px w-10 bg-[#c49a42]/70" /><span>{title}</span></div>;
}

function EditorialImage({ src, alt, credit, className = '' }: { src: string; alt: string; credit: string; className?: string }) {
  return (
    <figure className={`group relative isolate overflow-hidden bg-[#171d16] ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-8 text-[10px] tracking-wide text-white/80">{credit}</figcaption>
    </figure>
  );
}

export function MotherlandPage() {
  return (
    <article className="motherland-page overflow-hidden bg-[#f3eedf] text-[#201f19]">
      <section id="beginning" className="motherland-hero relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#10150f] text-white sm:min-h-[90svh]">
        <img src={images.hero} alt="Three generations of women standing together outdoors" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_35%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,12,8,.82)_0%,rgba(8,12,8,.38)_58%,rgba(8,12,8,.12)_100%),linear-gradient(0deg,rgba(8,12,8,.84)_0%,transparent_70%)]" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 sm:px-10 lg:px-16 lg:pb-24">
          <div className="max-w-5xl">
            <Eyebrow>01 · The Beginning of Life · AFRICA SPECTACLE</Eyebrow>
            <h1 className="mt-6 font-serif text-[clamp(3.8rem,10vw,9.5rem)] leading-[.88] tracking-[-.055em]">MOTHER<span className="spectacle-gold-text">LAND</span></h1>
            <p className="mt-7 max-w-3xl font-serif text-2xl leading-snug text-white/95 sm:text-3xl lg:text-4xl">The Women Who Birth, Nurture and Build Nations.</p>
            <p className="mt-6 max-w-2xl text-sm leading-[1.9] text-white/80 sm:text-base">To the woman who gave us life. To the woman who raised us. To the woman who taught us. To the woman who stood when others could not. To every woman who imagined what did not yet exist, built what others thought impossible, and opened doors for generations she might never meet.</p>\n            <p className="mt-5 font-serif text-xl text-[#f2d58d] sm:text-2xl">The story begins with her.</p>\n            <p className="mt-3 text-xs italic text-white/65">Before we became who we are, someone helped us become.</p>
            <a href="#the-inheritance" className="mt-9 inline-flex items-center gap-3 border border-[#f1d58b]/70 px-5 py-4 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#f8e9bc] transition hover:bg-[#f1d58b] hover:text-[#17170f]">Enter the story <ArrowDown className="h-4 w-4" /></a>
          </div>
          <p className="mt-12 text-[9px] uppercase tracking-[.16em] text-white/55">Photography: Sunil Chandra Sharma · Unsplash</p>
        </div>
      </section>

      <nav aria-label="MOTHERLAND chapters" className="sticky top-[72px] 2xl:top-[100px] z-30 border-b border-[#d7c9aa] bg-[#f5f0e5]/95 backdrop-blur-xl sm:top-[82px]">
        <div className="mx-auto flex max-w-[1440px] gap-5 overflow-x-auto px-5 py-4 sm:px-10 lg:justify-center">
          {chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`} className="shrink-0 text-[9px] font-extrabold uppercase tracking-[.14em] text-[#5f5b4e] transition hover:text-[#9a7029]">{chapter.number} <span className="ml-1 hidden sm:inline">{chapter.title}</span></a>)}
        </div>
      </nav>

      <section id="inheritance" className="scroll-mt-28 bg-[#f3eedf] px-5 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]"><ChapterLabel number="02" title="Mother Nature. Motherland. Humanity." /></div>\n        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><Eyebrow>Mother Nature · Motherland · Humanity</Eyebrow><h2 className="mt-5 max-w-xl font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">Three dimensions of one extraordinary inheritance.</h2></div>
          <div className="space-y-7 text-base leading-[1.9] text-[#555247] sm:text-lg">
            <p><strong className="font-semibold text-[#26251e]">Mother Nature</strong> gives us the planet: the soil beneath our feet, the water that sustains life, the forests, oceans, mountains, wildlife and living systems that make our existence possible.</p>
            <p><strong className="font-semibold text-[#26251e]">Motherland</strong> honours women across the world who give life, nurture, teach, cultivate, invent, create, lead, build enterprises and institutions, and pass knowledge from one generation to the next. It recognises motherhood in its many forms without reducing a woman's worth to whether she is a mother.</p>
            <p><strong className="font-semibold text-[#26251e]">Humanity</strong> is the inheritance we share—and the responsibility to care for the world and one another, so that those who come after us can build a better future.</p>
            <div className="border-l-2 border-[#bd9140] py-2 pl-6 font-serif text-2xl leading-relaxed text-[#6e5429] sm:text-3xl">Mother Nature gives us a world.<br/>Motherland helps shape humanity.<br/>Humanity carries the responsibility forward.</div>
          </div>
        </div>
        <div className="mx-auto mt-14 grid max-w-[1280px] gap-3 sm:grid-cols-3">
          <EditorialImage src={images.nature} alt="A woman standing in a cultivated field holding a plant" credit="Photo: EqualStock · Unsplash" className="aspect-[5/4]" />
          <EditorialImage src={images.generations} alt="Three generations of women together outdoors" credit="Photo: Sunil Chandra Sharma · Unsplash" className="aspect-[5/4]" />
          <EditorialImage src={images.builders} alt="Women working together in an agricultural field" credit="Photo: EqualStock · Unsplash" className="aspect-[5/4]" />
        </div>
      </section>

      <section id="generations" className="scroll-mt-28 grid bg-[#111710] text-[#f5efdf] lg:grid-cols-2">
        <EditorialImage src={images.craft} alt="A woman shaping a clay vessel in her workshop" credit="Photo: Cassidy Phillips · Unsplash" className="min-h-[360px] sm:min-h-[540px] lg:min-h-[720px]" />
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterLabel number="03" title="The Keepers of Generations" />
          <h2 className="font-serif text-5xl leading-[1.04] sm:text-6xl">Some legacies are carried in the heart.</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-white/75">
            <p>Before a language is written down, someone speaks it. Before a skill becomes a profession, someone teaches it. Before a tradition becomes part of a culture, someone keeps it alive.</p>
            <p>Across generations, women have carried stories, songs, recipes, values, practical knowledge and the wisdom of experience. Some are mothers and grandmothers. Others are adoptive and foster mothers, caregivers, teachers, mentors and women who guide people beyond their own families.</p>
            <p>A generation does not begin from nothing. It stands upon the care, courage and wisdom of those who came before.</p>
          </div>
          <p className="mt-9 border-t border-white/15 pt-6 font-serif text-2xl text-[#f0d58e]">Some of the greatest things we inherit are never written down.</p>
        </div>
      </section>

      <section id="builders" className="scroll-mt-28 bg-[#e9e0ce] px-5 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <ChapterLabel number="04" title="The Builders of Nations" />
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-end">
            <h2 className="max-w-4xl font-serif text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">Nations are built by the hands, minds and courage of women.</h2>
            <p className="max-w-xl text-base leading-[1.9] text-[#5a554a] sm:text-lg">Look closely at the foundations of every society. Women are growing food, educating children, caring for the sick, advancing science, creating art, building companies, developing industries and leading institutions. Their work is not peripheral to progress. It is part of its foundation.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <EditorialImage src={images.builders} alt="Women farmers working together in a field" credit="Photo: EqualStock · Unsplash" className="aspect-[5/4]" />
            <EditorialImage src={images.science} alt="A woman scientist working with laboratory equipment" credit="Photo: Julia Koblitz · Unsplash" className="aspect-[5/4]" />
            <EditorialImage src={images.craft} alt="A woman artisan shaping a ceramic work" credit="Photo: Cassidy Phillips · Unsplash" className="aspect-[5/4]" />
          </div>
          <p className="mt-10 max-w-3xl font-serif text-2xl leading-relaxed text-[#765b2c] sm:text-3xl">The strength of a nation is also found in the women who build it.</p>
        </div>
      </section>

      <section id="tomorrow" className="scroll-mt-28 grid bg-[#111710] text-[#f5efdf] lg:grid-cols-[1.05fr_.95fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <ChapterLabel number="05" title="The Architects of Tomorrow" />
          <h2 className="font-serif text-5xl leading-[1.04] sm:text-6xl">The future is already taking shape.</h2>
          <div className="mt-8 space-y-5 text-base leading-[1.9] text-white/75">
            <p>In classrooms, laboratories, farms, studios, workshops and boardrooms, women and girls are asking new questions, testing new ideas and building solutions to challenges that matter.</p>
            <p>They are entering fields once closed to them, creating enterprises, advancing technology, protecting ecosystems, shaping policy and imagining possibilities that previous generations were denied.</p>
            <p>The future is not something we wait for. It is something we build—and more voices must have the opportunity to shape it.</p>
          </div>
          <p className="mt-9 border-t border-white/15 pt-6 font-serif text-2xl text-[#f0d58e]">The next generation is not waiting for permission to imagine a better world.</p>
        </div>
        <EditorialImage src={images.future} alt="A young woman scientist working with laboratory equipment" credit="Photo: Chidera Faustina Okeke · Unsplash" className="min-h-[360px] sm:min-h-[540px] lg:min-h-[720px]" />
      </section>

      <section id="humanity" className="scroll-mt-28 bg-[#f3eedf] px-5 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <ChapterLabel number="06" title="One Humanity. Countless Stories." />
          <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-end">
            <h2 className="font-serif text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">Every woman has a story. Every story deserves dignity.</h2>
            <div className="space-y-5 text-base leading-[1.9] text-[#5a554a] sm:text-lg">
              <p>Across Africa, Asia, Europe, the Americas and Oceania, women live different lives, speak different languages, carry different histories and imagine different futures.</p>
              <p>There is no single image that can represent them all. Their stories deserve to be seen in their own complexity: as individuals, as contributors, as leaders, as creators, as carers and as human beings with their own hopes and choices.</p>
              <p>We honour the differences. We recognise the shared humanity.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <EditorialImage src={images.hero} alt="Three generations of women standing together outdoors" credit="Photo: Sunil Chandra Sharma · Unsplash" className="aspect-[4/5]" />
            <EditorialImage src={images.craft} alt="Woman artisan working carefully with clay" credit="Photo: Cassidy Phillips · Unsplash" className="aspect-[4/5]" />
            <EditorialImage src={images.science} alt="Woman scientist at work in a laboratory" credit="Photo: Julia Koblitz · Unsplash" className="aspect-[4/5]" />
            <EditorialImage src={images.nature} alt="Woman working with plants in a field" credit="Photo: EqualStock · Unsplash" className="aspect-[4/5]" />
          </div>
          <p className="mt-12 text-center font-serif text-3xl leading-tight text-[#705528] sm:text-4xl">One humanity. Countless stories. A shared future.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#090e0a] px-5 py-24 text-center text-[#f7f0df] sm:px-10 lg:py-36">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(202,157,52,.18),transparent_58%)]" />
        <div className="mx-auto max-w-5xl">
          <Eyebrow>A dedication to the women who shaped our world</Eyebrow>
          <h2 className="mt-7 font-serif text-5xl leading-[1.04] sm:text-7xl">To those who gave us life.<br/>To those who nurtured us.<br/><span className="spectacle-gold-text">To those who built, imagined and led.</span></h2>
          <p className="mx-auto mt-9 max-w-3xl text-base leading-[1.9] text-white/75 sm:text-lg">We honour those who came before us. We celebrate those who walk beside us. And we commit to building a world worthy of those who come after us.</p>
          <p className="mt-10 font-serif text-2xl uppercase tracking-[.08em] text-[#f2d58d] sm:text-3xl">We honour you.</p>\n          <p className="mt-5 font-serif text-xl leading-relaxed text-white/80">We honour those who came before us. We celebrate those who walk beside us. And we commit to building a world worthy of those who come after us.</p>\n          <p className="mt-8 text-sm font-extrabold uppercase tracking-[.18em] text-white/65">We are all sons and daughters of this planet.</p>
          <div className="mx-auto mt-12 h-px max-w-xs bg-gradient-to-r from-transparent via-[#d7ad46] to-transparent" />
          <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#f2d58d]">MOTHERLAND · AFRICA SPECTACLE</p>
          <p className="mt-3 font-serif text-xl text-white/70">The World Comes to Witness Africa.</p>
          <Link to="/" className="mt-10 inline-flex items-center gap-3 border border-[#d7ad46]/70 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#f3dfaa] transition hover:bg-[#d7ad46] hover:text-[#17170f]">Return to AFRICA SPECTACLE <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <aside className="bg-[#e9e0ce] px-5 py-8 text-center text-[11px] leading-relaxed text-[#706858] sm:px-10">
        <p className="mx-auto max-w-4xl">A global dedication. The photographs are illustrative editorial imagery; they do not claim to depict the individuals or stories described in the accompanying text. Photo rights and any additional permissions for identifiable people should be confirmed before paid promotional reuse.</p>
      </aside>
    </article>
  );
}
