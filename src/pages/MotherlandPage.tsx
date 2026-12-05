import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Heart, Globe2, Sparkles } from 'lucide-react';

export function MotherlandPage() {
  return (
    <div className="min-h-[70vh] bg-[#f7f2e8] text-[#182016]">
      <section className="relative isolate overflow-hidden bg-[#0b100c] px-5 py-20 text-[#f8f0dc] sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-1/2 w-[min(55vw,560px)] -translate-y-1/2 opacity-[.08]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="w-full" /></div>
        <div className="relative mx-auto max-w-[1180px]">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#f4d982]"><ArrowLeft className="h-4 w-4" /> Home</Link>
          <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e8c777]">A dedication from AFRICA SPECTACLE</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">To the women<br/><span className="spectacle-gold-text">of our world.</span></h1>
          <p className="mt-8 max-w-3xl font-serif text-xl leading-relaxed text-white/85 sm:text-2xl">To the women who have nurtured humanity, carried knowledge across generations, shaped cultures, built communities and helped the world become what it is.</p>
          <div className="mt-10 flex flex-wrap items-center gap-3 text-[9px] font-bold uppercase tracking-[.18em] text-[#f4e7c3]">
            <span className="inline-flex items-center gap-2 border border-[#e8c777]/35 px-4 py-3"><Heart className="h-4 w-4 text-[#e8c777]"/> Honour</span>
            <span className="inline-flex items-center gap-2 border border-[#e8c777]/35 px-4 py-3"><Globe2 className="h-4 w-4 text-[#e8c777]"/> Dignity</span>
            <span className="inline-flex items-center gap-2 border border-[#e8c777]/35 px-4 py-3"><Sparkles className="h-4 w-4 text-[#e8c777]"/> Possibility</span>
          </div>
        </div>
      </section>
      <section className="bg-[#141a13] px-5 py-12 text-[#f8f0dc] sm:px-10 lg:py-16" aria-label="A portrait celebrating cultural heritage">
        <div className="mx-auto grid max-w-[1180px] gap-8 md:grid-cols-[.9fr_1.1fr] md:items-center">
          <figure className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1587751544229-1a13176e5d63?auto=format&fit=crop&w=1600&q=85" alt="A Maasai woman wearing colourful traditional beadwork" loading="lazy" decoding="async" className="aspect-[4/5] max-h-[560px] w-full object-cover object-center"/>
            <figcaption className="mt-3 text-[10px] tracking-wide text-white/50">Portrait: Leonid Antsiferov / Unsplash · Maasai cultural portrait</figcaption>
          </figure>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#e8c777]">Many stories · One humanity</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Every woman carries a story worth seeing.</h2>
            <p className="mt-6 text-base leading-relaxed text-white/75">This portrait reflects one cultural expression from East Africa. It is not intended to represent all women or all African communities. Our dedication reaches beyond borders, celebrating the many identities, voices, talents and experiences of women around the world.</p>
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#a77c2e]">The Motherland dedication</p><h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">The world is shaped by women.</h2></div>
          <div className="space-y-6 text-base leading-relaxed text-[#4c4b3f]">
            <p>We honour mothers and grandmothers; daughters and sisters; teachers and healers; farmers and builders; scientists and artists; entrepreneurs and public servants; leaders, creators and quiet forces of change. We honour women in every nation, culture and generation.</p>
            <p>We recognise the many ways women have mothered humanity: through care, courage, wisdom, invention, leadership, work and the passing of life-giving knowledge from one generation to the next.</p>
            <p>This dedication honours women who are mothers and women who are not. A woman's dignity, contribution and potential are never measured by motherhood alone. Every woman deserves respect, opportunity, safety, recognition and the freedom to shape her own future.</p>
            <blockquote className="border-l-2 border-[#c49a42] py-2 pl-6 font-serif text-2xl leading-relaxed text-[#6f501d] sm:text-3xl">To honour the Motherland is to honour the women who help make the world a home for humanity.</blockquote>
            <p>From Africa to every part of the world, AFRICA SPECTACLE offers this dedication as part of its enduring respect for humanity, culture, creativity and shared possibility.</p>
            <Link to="/" className="inline-flex items-center gap-3 border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.17em] text-[#6f501d] transition hover:gap-5">Return to AFRICA SPECTACLE <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
