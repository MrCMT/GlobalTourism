import { Link } from 'react-router-dom';
import { ArrowRight, Ticket } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../services/supabase/client';

type RegistrationType = {
  id: string;
  name: string;
  description: string | null;
  fee_amount: number | string;
  currency: string;
  capacity: number | null;
};

function formatFee(amount: number | string, currency: string) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return 'Fee to be confirmed';
  if (value === 0) return 'No fee';
  return new Intl.NumberFormat('en-KE', { style: 'currency', currency: currency.trim(), maximumFractionDigits: 0 }).format(value);
}

export function TicketPanel() {
  const edition = useQuery({
    queryKey: ['kenya-2027-ticket-edition'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('editions')
        .select('id,edition_year,edition_type')
        .eq('edition_year', 2027)
        .eq('edition_type', 'national')
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const registrationTypes = useQuery({
    queryKey: ['kenya-2027-active-registration-types', edition.data?.id],
    enabled: Boolean(edition.data?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('registration_types')
        .select('id,name,description,fee_amount,currency,capacity')
        .eq('edition_id', edition.data!.id)
        .eq('active', true)
        .order('name', { ascending: true });
      if (error) throw error;
      return (data ?? []) as RegistrationType[];
    },
  });

  return (
    <section id="tickets" aria-labelledby="tickets-title" className="scroll-mt-28 bg-[#101810] px-4 py-10 text-[#f8f0dc] sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#e5c579]">The Kenya Experience · 23–25 July 2027</p><h2 id="tickets-title" className="mt-1 font-serif text-3xl sm:text-4xl">Tickets & participation</h2></div>
          <Ticket className="h-6 w-6 text-[#e5c579]" />
        </div>

        {edition.isLoading || registrationTypes.isLoading ? <div className="h-24 animate-pulse bg-white/10" /> :
          edition.error || registrationTypes.error ? <div className="border border-white/20 bg-white/[.04] p-5 text-sm text-white/75">Ticket information is temporarily unavailable. Please return later or submit an attendance enquiry.</div> :
          !edition.data ? <div className="border border-white/20 bg-white/[.04] p-5"><h3 className="font-serif text-xl">Registration details are being prepared.</h3><p className="mt-2 text-sm text-white/70">The 2027 national edition record is not currently available.</p></div> :
          registrationTypes.data?.length ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{registrationTypes.data.map(type => <article key={type.id} className="flex flex-col border border-[#c7a45d]/55 bg-white/[.045] p-5">
            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#e5c579]">Published participation category</p>
            <h3 className="mt-2 font-serif text-xl">{type.name}</h3>
            {type.description && <p className="mt-2 flex-1 text-xs leading-relaxed text-white/70">{type.description}</p>}
            <p className="mt-5 font-serif text-2xl tabular-nums">{formatFee(type.fee_amount, type.currency)}</p>
            <p className="mt-1 text-[10px] text-white/55">Per participant · published category terms apply</p>
            {type.capacity !== null && <p className="mt-2 text-[10px] text-white/55">Published capacity: {type.capacity}</p>}
            <Link to="/editions/kenya-2027/register" className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 bg-[#e5c579] px-4 py-2 text-xs font-bold text-[#172116]">Continue <ArrowRight className="h-4 w-4" /></Link>
          </article>)}</div> :
          <div className="border border-[#c7a45d]/55 bg-white/[.045] p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#e5c579]">Registration status</p>
            <h3 className="mt-2 font-serif text-2xl">Ticket sales are not yet open.</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">Participation categories, confirmed fees, capacity and ticket conditions will be published after formal approval. No ticket price or availability is being advertised at this stage.</p>
            <Link to="/editions/kenya-2027/register" className="mt-5 inline-flex min-h-10 items-center gap-2 border border-[#e5c579] px-4 py-2 text-xs font-bold text-[#f0d58f]">Attendance request information <ArrowRight className="h-4 w-4" /></Link>
          </div>
        }
      </div>
    </section>
  );
}
