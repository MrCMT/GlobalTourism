import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, CalendarDays, Clapperboard, Compass, Flag, Globe2, Handshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase/client';

type HostCycle = { id: string; cycle_year: number; edition_number: number; country_code: string; start_date: string | null; end_date: string | null; country_name: string; proposed_month: number; status: string; summary: string | null; edition: { id: string; edition_name: string; edition_year: number; status: string; start_date: string | null; end_date: string | null }[] };
const MONTHS = [
  { month: 'July', phase: 'Host edition and global opening', purpose: 'The live national edition brings the host country’s natural, cultural and human story onto the shared stage. The public-facing programme begins with the country’s defining chapter.', work: 'Edition delivery, visitor experience, media coverage and the opening of the country’s continuing story.', icon: Flag },
  { month: 'August', phase: 'The country remains in the spotlight', purpose: 'The host story continues after the live gathering. Audiences are guided from the flagship experience into deeper national discovery.', work: 'Global Spotlight distribution, country collection development and follow-up with contributors and partners.', icon: Clapperboard },
  { month: 'September', phase: 'Documentary and regional exploration', purpose: 'The first encounter becomes a fuller understanding of the country and its different regions, communities and capabilities.', work: 'Documentary deep-dives, regional stories, editorial research and verified destination information.', icon: Compass },
  { month: 'October', phase: 'Pan-African discovery and participation', purpose: 'The platform broadens the conversation beyond the previous host and invites audiences to explore other African national stories.', work: 'Country storytelling, schools and community engagement, audience participation and evidence-led public conversation.', icon: Globe2 },
  { month: 'November', phase: 'Next host preparation', purpose: 'While the previous host remains visible, the next edition advances through a disciplined institutional and operational readiness process.', work: 'National engagement, bid assessment, local consultation, feasibility, safety, conservation, visitor and partner readiness.', icon: Handshake },
  { month: 'December', phase: 'Second edition window and cycle transition', purpose: 'From 2028, December is an intended second-edition window in the six-month programme rhythm. A live edition appears only when a host and delivery plan are formally confirmed.', work: 'If confirmed: second edition and its public programme. Otherwise: continue the country showcase, close the annual record and prepare the next cycle.', icon: CalendarDays },
];
const HOST_STATUS: Record<string, string> = { inaugural: 'Inaugural', proposed: 'Proposed', in_engagement: 'In engagement', confirmed: 'Confirmed', preparing: 'Preparing', live: 'Live', completed: 'Completed', deferred: 'Deferred', cancelled: 'Cancelled' };

export function GlobalCalendarPage() {
  const hosts = useQuery({
    queryKey: ['global-calendar-host-cycles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('africa_spectacle_host_cycles')
        .select('id,cycle_year,edition_number,country_code,start_date,end_date,country_name,proposed_month,status,summary,edition:editions!editions_host_cycle_id_fkey(id,edition_name,edition_year,status,start_date,end_date)')
        .eq('is_public', true).order('cycle_year').order('edition_number');
      if (error) throw error;
      return (data ?? []) as HostCycle[];
    },
  });
  const formatDate = (host: HostCycle) => {
    const month = new Date(2000, host.proposed_month - 1).toLocaleString('en', { month: 'long' });
    const linkedEdition = host.edition?.[0];
    const startDate = linkedEdition?.start_date ?? host.start_date;
    const endDate = linkedEdition?.end_date ?? host.end_date;
    if (!startDate) return host.cycle_year + ' · ' + month + ' · ' + (HOST_STATUS[host.status] ?? 'Status to be verified');
    const date = (value: string) => new Date(value + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    return date(startDate) + (endDate && endDate !== startDate ? ' – ' + date(endDate) : '');
  };

  return <main className="bg-[#f6f0e4] text-[#1c241b]">
    <section className="bg-[#101810] px-5 pb-16 pt-24 text-white sm:px-10 lg:pb-24 lg:pt-32">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#e5c579]">AFRICA SPECTACLE · The Global Calendar</p>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.04] sm:text-7xl">One African story continues. Another prepares to begin.</h1>
        <p className="mt-7 max-w-3xl text-base leading-[1.9] text-white/75 sm:text-lg">The calendar is more than event dates. It is the operating rhythm that connects live editions, continuous country showcasing, public participation and preparation for the next host.</p>
        <p className="mt-5 max-w-3xl border-l-2 border-[#d7ad46] pl-5 text-sm leading-relaxed text-[#f2e7ce]">The July–December cycle is the programme framework. Month-by-month activities are not presented as confirmed public events unless they are separately approved, scheduled and published.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/editions/kenya-2027/calendar" className="inline-flex items-center gap-2 bg-[#e5c579] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#172016]">Kenya 2027 · Three-day calendar <ArrowUpRight className="h-4 w-4" /></Link><Link to="/africa-spectacle#spotlight" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">The Global Spotlight <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
    <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 lg:py-20">
      <div className="grid gap-4 border-b border-[#d8cdb6] pb-8 md:grid-cols-3">
        <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Continuous showcase</p><h2 className="mt-2 font-serif text-2xl">A host nation stays visible.</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">The previous host’s story continues through films, country collections, regional journeys and documented legacy.</p></div>
        <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Preparation</p><h2 className="mt-2 font-serif text-2xl">The next host advances.</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">Institutional engagement, feasibility, community participation and operational readiness progress before public confirmation.</p></div>
        <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">Participation</p><h2 className="mt-2 font-serif text-2xl">The public has a role.</h2><p className="mt-2 text-sm leading-relaxed text-[#68675c]">People can discover, contribute, vote when a campaign is open, attend confirmed experiences and partner through clear pathways.</p></div>
      </div>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-5"><div><p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">July–December</p><h2 className="mt-3 font-serif text-4xl">The six-month programme cycle.</h2></div><p className="max-w-xl text-xs leading-relaxed text-[#777366]">An operating sequence, not a promise of six monthly public events. Confirmed activities will be published from approved programme records.</p></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MONTHS.map(({ month, phase, purpose, work, icon: Icon }, index) => <article key={month} className="border border-[#d9cfb9] bg-white p-6">
          <div className="flex items-center justify-between"><span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">0{index + 1} · {month}</span><Icon className="h-5 w-5 text-[#98702c]" /></div>
          <h3 className="mt-4 font-serif text-2xl">{phase}</h3><p className="mt-3 text-sm leading-relaxed text-[#5f5b50]">{purpose}</p><p className="mt-4 border-t border-[#eee6d8] pt-4 text-xs leading-relaxed text-[#777366]"><strong>Programme work:</strong> {work}</p>
        </article>)}
      </div>
      <div className="mt-14 border border-[#d8cdb6] bg-[#eee5d2] p-7 sm:p-9">
        <p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">Year-round preparation · January–June</p>
        <h2 className="mt-3 font-serif text-3xl">The work begins before the live edition.</h2>
        <p className="mt-4 max-w-4xl text-sm leading-[1.9] text-[#5e5a4e]">Research and verification, country-story commissioning, host engagement, bid and feasibility review, funding and partner development, programme design, visitor planning, conservation and safety review, production and media preparation continue through the first half of the year. No host is announced as confirmed until the formal approval and readiness gates are met.</p>
      </div>
      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#98702c]">Published host programme</p><h2 className="mt-3 font-serif text-3xl">The editions and proposed chapters.</h2></div><Link to="/host-nations" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">Host nations & national bids <ArrowUpRight className="h-4 w-4" /></Link></div>
        {hosts.isLoading ? <p className="mt-5 text-sm text-[#777366]">Loading host programme…</p> : hosts.isError ? <p role="alert" className="mt-5 border border-[#d8cdb6] bg-white p-5 text-sm">Host programme data is temporarily unavailable.</p> : hosts.data?.length ? <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{hosts.data.map(host => <article key={host.id} className="border border-[#d9cfb9] bg-white p-6"><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#98702c]">{host.cycle_year} · Edition {host.edition_number}</p><h3 className="mt-3 font-serif text-2xl">{host.country_name}</h3><p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#786a4e]">{HOST_STATUS[host.status] ?? 'Status to be verified'}</p><p className="mt-3 text-sm leading-relaxed text-[#68675c]">{host.summary}</p><p className="mt-4 border-t border-[#eee6d8] pt-3 text-xs text-[#777366]">{formatDate(host)}</p>{host.edition?.length && host.country_code === 'KE' && host.cycle_year === 2027 ? <Link to="/editions/kenya-2027" className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#76571f] underline">Explore this edition <ArrowUpRight className="h-4 w-4" /></Link> : null}</article>)}</div> : <p className="mt-5 border border-[#d8cdb6] bg-white p-6 text-sm text-[#666456]">No public host-cycle records are available.</p>}
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/countries" className="border border-[#d9cfb9] bg-white p-5"><Globe2 className="h-5 w-5 text-[#98702c]" /><h3 className="mt-3 font-serif text-xl">The countries</h3><p className="mt-2 text-xs text-[#68675c]">Explore national stories.</p></Link>
        <Link to="/vote/next-africa-destination" className="border border-[#d9cfb9] bg-white p-5"><ShieldCheck className="h-5 w-5 text-[#98702c]" /><h3 className="mt-3 font-serif text-xl">The public vote</h3><p className="mt-2 text-xs text-[#68675c]">See the campaign status and voting rules.</p></Link>
        <Link to="/host/bid" className="border border-[#d9cfb9] bg-white p-5"><Flag className="h-5 w-5 text-[#98702c]" /><h3 className="mt-3 font-serif text-xl">Host a future edition</h3><p className="mt-2 text-xs text-[#68675c]">Official national candidature channel.</p></Link>
        <Link to="/participate" className="border border-[#d9cfb9] bg-white p-5"><Handshake className="h-5 w-5 text-[#98702c]" /><h3 className="mt-3 font-serif text-xl">Participate</h3><p className="mt-2 text-xs text-[#68675c]">Visitor, partner, sponsor, media and institution pathways.</p></Link>
      </div>
    </section>
  </main>;
}
