import { useMemo, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, ClipboardList, RefreshCw, ShieldCheck } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useAuth } from '../hooks/useAuth';

type AttendanceRequest = {
  id: string;
  reference_code: string;
  booking_category: string;
  full_name: string;
  email: string;
  phone_e164: string;
  country_iso2: string;
  citizenship_country_iso2: string;
  event_days: string[];
  adult_count: number;
  child_count: number;
  attendee_count: number | null;
  accessibility_requirements: string | null;
  travel_support_interest: string | null;
  plans_to_extend_kenya_stay: boolean;
  status: string;
  created_at: string;
};

const STAFF_ROLES = ['super_admin', 'platform_steward', 'edition_manager', 'registration_manager', 'finance_manager'];
const STATUSES = ['received', 'under_review', 'confirmed', 'declined', 'cancelled'] as const;
const DAY_LABELS: Record<string, string> = { friday: 'Friday · 23 July', saturday: 'Saturday · 24 July', sunday: 'Sunday · 25 July' };

export function AdminEventBookingsPage() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<(typeof STATUSES)[number] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');

  const roles = useQuery({
    queryKey: ['current-user-roles', user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', user!.id);
      if (error) throw error;
      return (data ?? []).map(row => row.role as string);
    },
  });
  const authorised = Boolean(roles.data?.some(role => STAFF_ROLES.includes(role)));

  const requests = useQuery({
    queryKey: ['admin-kenya-2027-attendance-requests'],
    enabled: authorised,
    queryFn: async () => {
      const { data, error } = await supabase.from('event_booking_requests')
        .select('id,reference_code,booking_category,full_name,email,phone_e164,country_iso2,citizenship_country_iso2,event_days,adult_count,child_count,attendee_count,accessibility_requirements,travel_support_interest,plans_to_extend_kenya_stay,status,created_at')
        .order('created_at', { ascending: false })
        .limit(200);
      if (error) throw error;
      return (data ?? []) as AttendanceRequest[];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: (typeof STATUSES)[number] }) => {
      const { error } = await supabase.from('event_booking_requests').update({ status }).eq('id', id);
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Attendance request status updated.');
      await queryClient.invalidateQueries({ queryKey: ['admin-kenya-2027-attendance-requests'] });
    },
    onError: error => setNotice(error instanceof Error ? error.message : 'Unable to update this request.'),
  });

  const visibleRequests = useMemo(() => {
    const rows = requests.data ?? [];
    const query = search.trim().toLowerCase();
    return rows.filter(row => {
      const matchesStatus = filter === 'all' || row.status === filter;
      const matchesSearch = !query || [row.reference_code, row.full_name, row.email, row.phone_e164].some(value => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [requests.data, filter, search]);

  const counts = useMemo(() => {
    const rows = requests.data ?? [];
    return {
      total: rows.length,
      received: rows.filter(row => row.status === 'received').length,
      reviewing: rows.filter(row => row.status === 'under_review').length,
      confirmed: rows.filter(row => row.status === 'confirmed').length,
    };
  }, [requests.data]);

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-charcoal-600">Checking your session…</div>;
  if (!user) return <Navigate to="/auth/sign-in" replace />;
  if (roles.isLoading) return <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-charcoal-600">Checking your permissions…</div>;
  if (roles.error || !authorised) return <div className="mx-auto max-w-3xl px-4 py-20"><div className="border border-red-200 bg-red-50 p-7"><AlertCircle className="h-7 w-7 text-red-700" /><h1 className="mt-3 font-serif text-2xl text-savannah-950">Access not authorised</h1><p className="mt-2 text-sm text-charcoal-700">Your account does not have a role authorised to review Kenya 2027 attendance requests. No applicant records have been displayed.</p><Link to="/" className="mt-5 inline-flex text-sm font-semibold text-savannah-800 underline">Return to the website</Link></div></div>;

  return (
    <div className="min-h-[70vh] bg-sand-50">
      <section className="bg-savannah-950 px-4 py-10 text-sand-50 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gold-300">Secure administration · Kenya 2027</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl">Attendance requests</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand-100/75">Private review queue for attendance requests for 23–25 July 2027. Requests are not tickets, bookings or payment obligations.</p>
          <Link to="/admin/intake" className="mt-5 inline-flex text-xs font-semibold text-gold-200 underline">View wider participation applications</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 grid gap-3 sm:grid-cols-4">
          <Metric label="Loaded requests" value={counts.total} />
          <Metric label="New" value={counts.received} />
          <Metric label="Under review" value={counts.reviewing} />
          <Metric label="Confirmed" value={counts.confirmed} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" aria-label="Filter attendance requests">
            {(['all', ...STATUSES] as const).map(value => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`border px-3 py-2 text-[11px] font-semibold capitalize ${filter === value ? 'border-savannah-900 bg-savannah-900 text-white' : 'border-savannah-300 bg-white text-savannah-800 hover:bg-savannah-50'}`}>{value === 'all' ? 'All requests' : value.replace(/_/g, ' ')}</button>)}
          </div>
          <div className="flex flex-wrap gap-2">
            <input aria-label="Search requests" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search name, email or reference" className="min-h-9 w-64 border border-savannah-300 bg-white px-3 text-xs text-savannah-950 outline-none focus:border-gold-500" />
            <button type="button" onClick={() => void requests.refetch()} className="inline-flex min-h-9 items-center gap-2 border border-savannah-300 bg-white px-3 text-xs font-semibold text-savannah-800"><RefreshCw className="h-3.5 w-3.5" /> Refresh</button>
          </div>
        </div>

        {notice && <p className="mt-4 border border-savannah-200 bg-white px-4 py-3 text-sm text-savannah-900" role="status">{notice}</p>}
        {requests.isLoading ? <p className="py-12 text-sm text-charcoal-600">Loading attendance requests…</p> :
          requests.error ? <div className="mt-5 border border-red-200 bg-red-50 p-5 text-sm text-red-800" role="alert">The attendance queue could not be loaded. Check your staff role and database permissions.</div> :
          visibleRequests.length ? <div className="mt-5 space-y-3">{visibleRequests.map(row => <article key={row.id} className="border border-savannah-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><div className="flex flex-wrap items-center gap-2"><span className="border border-gold-300 bg-gold-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-earth-800">{row.booking_category.replace(/_/g, ' ')}</span><span className="text-[10px] text-charcoal-500">{new Date(row.created_at).toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' })}</span></div><h2 className="mt-2 font-serif text-xl text-savannah-950">{row.full_name}</h2><p className="mt-1 text-xs text-charcoal-600">{row.email} · {row.phone_e164}</p><p className="mt-1 text-[11px] text-charcoal-500">Phone country: {row.country_iso2} · Citizenship: {row.citizenship_country_iso2}</p></div>
              <div className="text-right"><p className="font-mono text-xs font-bold text-savannah-800">{row.reference_code}</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-500">{row.status.replace(/_/g, ' ')}</p></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-savannah-100 pt-3 text-xs text-charcoal-700">
              <span><strong>{row.attendee_count ?? row.adult_count + row.child_count}</strong> attendees ({row.adult_count} adults · {row.child_count} children)</span>
              <span>{row.event_days.map(day => DAY_LABELS[day] ?? day).join(' · ')}</span>
              {row.plans_to_extend_kenya_stay && <span>Plans to extend Kenya stay</span>}
            </div>
            {row.accessibility_requirements && <p className="mt-3 bg-sand-50 p-3 text-xs leading-relaxed text-charcoal-700"><strong>Accessibility:</strong> {row.accessibility_requirements}</p>}
            {row.travel_support_interest && <p className="mt-2 bg-sand-50 p-3 text-xs leading-relaxed text-charcoal-700"><strong>Travel support interest:</strong> {row.travel_support_interest}</p>}
            <p className="mt-4 text-[11px] leading-relaxed text-charcoal-500">Only mark a request confirmed after availability, approved terms and the required arrangements have been checked. This status does not issue a ticket or authorise protected-area entry.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUSES.map(status => <button key={status} type="button" disabled={updateStatus.isPending || row.status === status} onClick={() => updateStatus.mutate({ id: row.id, status })} className="border border-savannah-300 px-3 py-1.5 text-[10px] font-semibold capitalize text-savannah-800 hover:bg-savannah-50 disabled:opacity-40">{status.replace(/_/g, ' ')}</button>)}
            </div>
          </article>)}</div> :
          <div className="mt-5 border border-dashed border-savannah-300 bg-white p-10 text-center"><ClipboardList className="mx-auto h-8 w-8 text-savannah-700" /><h2 className="mt-3 font-serif text-xl text-savannah-950">No attendance requests in this view</h2><p className="mt-2 text-sm text-charcoal-600">New requests will appear after a successful public submission.</p></div>
        }
        <div className="mt-7 flex items-center gap-2 text-xs text-charcoal-500"><ShieldCheck className="h-4 w-4" /> Access is enforced by Supabase roles, column grants and row-level security. No ticket pricing or payment data is shown in this queue.</div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <div className="border border-savannah-200 bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-500">{label}</p><p className="mt-2 font-serif text-3xl tabular-nums text-savannah-950">{value}</p></div>;
}
