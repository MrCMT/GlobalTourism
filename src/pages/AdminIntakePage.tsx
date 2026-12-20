import { useMemo, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, ClipboardList, RefreshCw, ShieldCheck } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useAuth } from '../hooks/useAuth';

type IntakeRow = {
  id: string;
  reference_code: string;
  application_type: string;
  full_name: string;
  email: string;
  phone: string | null;
  organisation_name: string | null;
  country_code: string;
  participant_count: number;
  county: string | null;
  role_title: string | null;
  category: string | null;
  website: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

const STAFF_ROLES = ['super_admin', 'platform_steward', 'edition_manager', 'registration_manager', 'partner_manager', 'media_manager', 'finance_manager'];
const ATTENDANCE_REVIEW_ROLES = ['super_admin', 'platform_steward', 'edition_manager', 'registration_manager', 'finance_manager'];
const FILTERS = ['all', 'visitor', 'partner', 'sponsor', 'media', 'institution'] as const;

export function AdminIntakePage() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [notice, setNotice] = useState('');

  const roles = useQuery({
    queryKey: ['current-user-roles', user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', user!.id);
      if (error) throw error;
      return (data ?? []).map((row) => row.role as string);
    },
  });

  const authorised = Boolean(roles.data?.some((role) => STAFF_ROLES.includes(role)));

  const applications = useQuery({
    queryKey: ['admin-intake-applications', filter],
    enabled: authorised,
    queryFn: async () => {
      let query = supabase.from('public_intake_applications')
        .select('id,reference_code,application_type,full_name,email,phone,organisation_name,country_code,participant_count,county,role_title,category,website,message,status,created_at')
        .order('created_at', { ascending: false })
        .limit(100);
      if (filter !== 'all') query = query.eq('application_type', filter);
      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []) as IntakeRow[];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from('public_intake_applications')
        .update({ status, reviewed_by: user!.id, reviewed_at: new Date().toISOString(), updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Application status updated.');
      await queryClient.invalidateQueries({ queryKey: ['admin-intake-applications'] });
    },
    onError: (error) => setNotice(error instanceof Error ? error.message : 'Unable to update this application.'),
  });

  const counts = useMemo(() => {
    const rows = applications.data ?? [];
    return {
      total: rows.length,
      pending: rows.filter((row) => row.status === 'pending_review').length,
      reviewing: rows.filter((row) => row.status === 'in_review').length,
    };
  }, [applications.data]);

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-charcoal-600">Checking your session…</div>;
  if (!user) return <Navigate to="/auth/sign-in" replace />;
  if (roles.isLoading) return <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-charcoal-600">Checking your permissions…</div>;
  if (roles.error || !authorised) {
    return <div className="mx-auto max-w-3xl px-4 py-20"><div className="rounded-2xl border border-red-200 bg-red-50 p-7"><AlertCircle className="h-7 w-7 text-red-700" /><h1 className="mt-3 font-serif text-2xl text-savannah-950">Access not authorised</h1><p className="mt-2 text-sm text-charcoal-700">Your account does not have a role that can review public participation applications. No application records have been displayed.</p><Link to="/" className="mt-5 inline-flex text-sm font-semibold text-savannah-800 underline">Return to the website</Link></div></div>;
  }

  return (
    <div className="min-h-[70vh] bg-sand-50">
      <section className="bg-savannah-950 px-4 py-12 text-sand-50 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-gold-300">Secure administration</p>
          <h1 className="mt-2 font-serif text-4xl">Participation applications</h1>
          <p className="mt-3 max-w-2xl text-sm text-sand-100/75">Private review queue for visitor, partner, sponsor, media and institutional expressions of interest.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {roles.data?.some((role) => ATTENDANCE_REVIEW_ROLES.includes(role)) && <Link to="/admin/event-bookings" className="inline-flex border border-gold-300/50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-gold-200 transition hover:bg-white/5">Review Kenya 2027 attendance requests</Link>}
            {roles.data?.some((role) => role === 'super_admin' || role === 'platform_steward') && <Link to="/admin/africa-spectacle" className="inline-flex border border-gold-300/50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-gold-200 transition hover:bg-white/5">Manage AFRICA SPECTACLE editorial programme</Link>}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <Metric label="Loaded applications" value={counts.total} />
          <Metric label="Awaiting review" value={counts.pending} />
          <Metric label="In review" value={counts.reviewing} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" aria-label="Filter applications">
            {FILTERS.map((value) => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`rounded-full px-4 py-2 text-xs font-semibold capitalize ${filter === value ? 'bg-savannah-900 text-white' : 'border border-savannah-300 bg-white text-savannah-800 hover:bg-savannah-50'}`}>{value === 'all' ? 'All applications' : value}</button>)}
          </div>
          <button type="button" onClick={() => void applications.refetch()} className="inline-flex items-center gap-2 rounded-full border border-savannah-300 bg-white px-4 py-2 text-xs font-semibold text-savannah-800"><RefreshCw className="h-3.5 w-3.5" /> Refresh</button>
        </div>
        {notice && <p className="mt-5 rounded-lg border border-savannah-200 bg-white px-4 py-3 text-sm text-savannah-900" role="status">{notice}</p>}
        {applications.isLoading ? <p className="py-12 text-sm text-charcoal-600">Loading applications…</p> : applications.error ? <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800" role="alert">The application queue could not be loaded. Your permissions and database access should be checked.</div> : applications.data?.length ? (
          <div className="mt-6 space-y-4">
            {applications.data.map((row) => <article key={row.id} className="rounded-2xl border border-savannah-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-gold-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-earth-800">{row.application_type}</span><span className="text-xs text-charcoal-500">{new Date(row.created_at).toLocaleString()}</span></div><h2 className="mt-3 font-serif text-xl text-savannah-950">{row.full_name}</h2><p className="mt-1 text-sm text-charcoal-600">{row.email}{row.phone ? ` · ${row.phone}` : ''}</p></div>
                <div className="text-right"><p className="font-mono text-xs font-semibold text-savannah-800">{row.reference_code}</p><p className="mt-1 text-xs capitalize text-charcoal-500">{row.status.replace(/_/g, ' ')}</p></div>
              </div>
              {(row.organisation_name || row.role_title || row.category || row.county) && <p className="mt-4 text-sm text-charcoal-700">{[row.organisation_name, row.role_title, row.category, row.county, row.country_code, `${row.participant_count} participants`].filter(Boolean).join(' · ')}</p>}
              {row.website && <a href={row.website} target="_blank" rel="noreferrer" className="mt-2 inline-block break-all text-xs text-savannah-700 underline">{row.website}</a>}
              {row.message && <p className="mt-4 whitespace-pre-wrap rounded-lg bg-sand-50 p-4 text-sm leading-relaxed text-charcoal-700">{row.message}</p>}
              <div className="mt-5 flex flex-wrap gap-2">
                {['pending_review','in_review','approved','declined'].map((status) => <button key={status} type="button" disabled={updateStatus.isPending || row.status === status} onClick={() => updateStatus.mutate({ id: row.id, status })} className="rounded-full border border-savannah-300 px-3 py-1.5 text-xs font-semibold capitalize text-savannah-800 hover:bg-savannah-50 disabled:opacity-40">{status.replace(/_/g, ' ')}</button>)}
              </div>
            </article>)}
          </div>
        ) : <div className="mt-6 rounded-2xl border border-dashed border-savannah-300 bg-white p-12 text-center"><ClipboardList className="mx-auto h-8 w-8 text-savannah-700" /><h2 className="mt-3 font-serif text-xl text-savannah-950">No applications in this view</h2><p className="mt-2 text-sm text-charcoal-600">New expressions of interest will appear here after successful submission.</p></div>}
        <div className="mt-8 flex items-center gap-2 text-xs text-charcoal-500"><ShieldCheck className="h-4 w-4" /> Access is enforced by Supabase authentication and row-level security.</div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <div className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-charcoal-500">{label}</p><p className="mt-2 font-serif text-3xl text-savannah-950">{value}</p></div>;
}
