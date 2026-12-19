import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const tiers = [
  { name: 'THE SIGNATURE', label: 'Signature', price: '100,000', tone: 'gold' },
  { name: 'THE SPECTACLE', label: 'Enhanced', price: '50,000', tone: 'light' },
  { name: 'THE KENYA EXPERIENCE', label: 'General admission', price: '10,000', tone: 'dark' },
] as const;

export function TicketPanel() {
  return <section id="tickets" aria-labelledby="tickets-title" className="scroll-mt-28 bg-[#101810] px-4 py-12 text-[#f8f0dc] sm:px-8 lg:py-16">
    <div className="mx-auto max-w-[1320px]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#e5c579]">The Kenya Experience · 24 July 2027</p>
          <h2 id="tickets-title" className="mt-2 font-serif text-4xl sm:text-5xl">Tickets</h2></div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier, i) => <article key={tier.name} className={`flex flex-col rounded-xl border p-6 shadow-lg ${tier.tone === 'gold' ? 'border-[#e6c875] bg-[linear-gradient(135deg,#f2d990,#b78b3e)] text-[#171b14]' : tier.tone === 'light' ? 'border-[#c5ac70] bg-[#f4efe3] text-[#182018]' : 'border-[#a78a49] bg-[#202a21] text-[#f8f0dc]'}`}>
          <p className="text-xs font-bold uppercase tracking-[.18em]">0{i + 1} · {tier.label}</p>
          <h3 className="mt-4 font-serif text-2xl">{tier.name}</h3>
          <p className="mt-6 font-serif text-4xl tabular-nums">KSh {tier.price}</p>
          <p className="mt-1 text-xs">Indicative price per person</p>
          <Link to="/editions/kenya-2027/register" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#101810] px-4 py-3 text-sm font-bold text-[#f1d58c] transition hover:bg-[#283325] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c99d42]">Request booking <ArrowRight className="h-4 w-4" /></Link>
        </article>)}
      </div>
    </div>
  </section>;
}
