import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ClipboardCheck, Globe2, Landmark, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase/client';

type HostCycle = {
  id: string;
  cycle_year: number;
  edition_number: number;
  country_code: string;
  country_name: string;
  proposed_month: number | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  summary: string | null;
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const STATUS: Record<string, string> = {
  inaugural: 'Inaugural', proposed: 'Proposed', in_engagement: 'Institutional engagement',
  confirmed: 'Confirmed', preparing: 'In preparation', live: 'Live', completed: 'Completed',
  deferred: 'Deferred', cancelled: 'Cancelled',
};

function dateLabel(item: HostCycle) {
  if (item.start_date && item.end_date) {
    const start = new Date(`${item.start_date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const end = new Date(`${item.end_date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return `${start} – ${end}`;
  }
  const month = item.proposed_month ? MONTHS[item.proposed_month - 1] : null;
  return month ? `${month} ${item.cycle_year} · Proposed window` : `Timing to be determined · ${item.cycle_year}`;
}

export function HostNationsPage() {
  const hosts = useQuery({
    queryKey: ['public-host-nations-and-bids'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('africa_spectacle_host_cycles')
        .select('id,cycle_year,edition_number,country_code,country_name,proposed_month,start_date,end_date,status,summary')
        .eq('is_public', true)
        .order('cycle_year', { ascending: true })
        .order('edition_number', { ascending: true });
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
  });

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#202820]">
      <section className="bg-[#101813] text-[#f7f4ec]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#d2ad61]">AFRICA SPECTACLE · HOST NATIONS</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl">A nation’s story. A place on the global stage.</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75">Every African country has a distinct story. Host editions are built around the character, priorities and possibilities of each nation—not a single theme imposed across the continent.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/host/bid" className="inline-flex min-h-10 items-center gap-2 bg-[#d2ad61] px-4 py-2 text-xs font-bold text-[#172016]">Official national bid channel <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/editions" className="inline-flex min-h-10 items-center gap-2 border border-white/35 px-4 py-2 text-xs font-semibold text-white">View the global calendar <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-3 md:grid-cols-3">
          <article className="border border-[#dedbd2] bg-white p-4"><Globe2 className="h-5 w-5 text-[#98702c]" /><h2 className="mt-3 font-serif text-lg">One platform. Distinct nations.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">Each host country determines the national story it wishes to present, with its own landscapes, people, culture, industries and future.</p></article>
          <article className="border border-[#dedbd2] bg-white p-4"><Landmark className="h-5 w-5 text-[#98702c]" /><h2 className="mt-3 font-serif text-lg">Government-led candidature.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">National bids are submitted by formally authorised representatives of government institutions or a recognised national host committee.</p></article>
          <article className="border border-[#dedbd2] bg-white p-4"><ShieldCheck className="h-5 w-5 text-[#98702c]" /><h2 className="mt-3 font-serif text-lg">Readiness before selection.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">A public vote may inform the conversation. It does not replace host consent, due diligence, safety, conservation or delivery assessment.</p></article>
        </section>

        <section className="mt-9">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] pb-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Public host-cycle register</p><h2 className="mt-1 font-serif text-2xl">Nations in the programme.</h2></div>
            <span className="text-[10px] text-[#74786f]">Only public host-cycle records are displayed</span>
          </div>
          {hosts.isLoading ? <div className="mt-4 h-24 animate-pulse bg-white" /> :
            hosts.error ? <div role="alert" className="mt-4 border border-[#dedbd2] bg-white p-5 text-sm text-[#626b61]">The public host register is temporarily unavailable. Please return later.</div> :
            hosts.data?.length ? <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{hosts.data.map(host => <article key={host.id} className="border border-[#dedbd2] bg-white p-4">
              <div className="flex items-start justify-between gap-3"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#98702c]">{host.cycle_year} · Edition {host.edition_number}</p><span className="border border-[#e5dfd2] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#687066]">{STATUS[host.status] ?? 'Status to be verified'}</span></div>
              <h3 className="mt-3 font-serif text-2xl">{host.country_name}</h3>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#74786f]">Country code · {host.country_code}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#626b61]">{host.summary || 'A public host-cycle record. Further details will be published when approved.'}</p>
              <p className="mt-4 border-t border-[#eeeae1] pt-3 text-[11px] font-semibold text-[#4f594f]">{dateLabel(host)}</p>
            </article>)}</div> :
            <div className="mt-4 border border-dashed border-[#d8d2c4] bg-white p-6"><h3 className="font-serif text-xl">Future host records will appear here.</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#687066]">Only public host-cycle records are shown. A country's appearance as a proposed candidate does not mean it has been selected or has agreed to host an edition.</p></div>
          }
        </section>

        <section className="mt-10 grid gap-6 border-y border-[#dedbd2] py-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">National candidature</p><h2 className="mt-2 font-serif text-3xl">How a host proposal proceeds.</h2><p className="mt-3 text-sm leading-relaxed text-[#626b61]">The process protects national consent, institutional accountability and the practical requirements of responsible delivery.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['01', 'Authorised national interest', 'A government office or recognised national host committee identifies an authorised representative.'],
              ['02', 'Confidential bid submission', 'The representative submits the national proposition, proposed edition, programme, infrastructure and supporting evidence.'],
              ['03', 'Assessment and engagement', 'The Secretariat reviews governance, delivery capacity, visitor readiness, security, conservation and community participation.'],
              ['04', 'Decision and publication', 'A host decision is recorded. Public status changes only when the relevant decision and publication approvals are complete.'],
            ].map(([number,title,body]) => <article key={number} className="border border-[#dedbd2] bg-white p-4"><span className="font-serif text-xl text-[#b28a3e]">{number}</span><h3 className="mt-2 font-serif text-lg">{title}</h3><p className="mt-2 text-xs leading-relaxed text-[#626b61]">{body}</p></article>)}
          </div>
        </section>

        <section className="mt-8 grid gap-3 md:grid-cols-2">
          <article className="border border-[#dedbd2] bg-white p-5"><ClipboardCheck className="h-5 w-5 text-[#98702c]" /><h2 className="mt-3 font-serif text-xl">Who can submit a national bid?</h2><p className="mt-2 text-sm leading-relaxed text-[#626b61]">Only a representative formally authorised by the AFRICA SPECTACLE Secretariat can access the confidential bid form. General organisations and individual visitors cannot submit a national candidature through this channel.</p><Link to="/host/bid" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#76591f] underline">Read the official bid requirements <ArrowRight className="h-4 w-4" /></Link></article>
          <article className="border border-[#dedbd2] bg-white p-5"><Globe2 className="h-5 w-5 text-[#98702c]" /><h2 className="mt-3 font-serif text-xl">The public has a voice.</h2><p className="mt-2 text-sm leading-relaxed text-[#626b61]">When a destination-vote campaign is formally opened, eligible participants can cast a verified vote. Public voting is advisory and is not a substitute for institutional selection and readiness review.</p><Link to="/vote/next-africa-destination" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#76591f] underline">View the public vote <ArrowRight className="h-4 w-4" /></Link></article>
        </section>
      </div>
    </main>
  );
}
