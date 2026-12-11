import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Inbox, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { useAuth } from '../../hooks/useAuth';
import { useSubmitObservation } from '../../hooks/useObservations';

const inputCls = 'w-full rounded-lg border border-savannah-200 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400';
const labelCls = 'block text-sm font-semibold text-savannah-900 mb-1.5';
const SPECIES = ['Blue wildebeest', 'Plains zebra', "Thomson's gazelle", "Grant's gazelle"] as const;

export function SubmitObservationPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const mutation = useSubmitObservation();
  const today = new Date().toISOString().slice(0, 10);

  if (!session) {
    return (
      <div>
        <PageHeader eyebrow="Participate" title="Submit a Wildlife Observation" />
        <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl rounded-2xl border border-savannah-200 bg-white p-8 shadow-sm">
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 border border-gold-300 text-gold-700">
              <Inbox className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <p className="text-charcoal-700 leading-relaxed mb-6">
              Observation submissions require an account. Signing in keeps the review process
              accountable: every report is traceable to its submitter, and only verified,
              non-sensitive observations can appear publicly.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/auth/sign-in" className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors">
                Sign in
              </Link>
              <Link to="/auth/sign-up" className="inline-flex items-center gap-2 rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-700 hover:bg-savannah-50 transition-colors">
                Create an account
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (submittedId) {
    return (
      <div>
        <PageHeader eyebrow="Participate" title="Observation submitted" />
        <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl rounded-2xl border border-savannah-200 bg-white p-8 shadow-sm">
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-savannah-50 border border-savannah-200 text-savannah-700">
              <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h2 className="font-serif text-2xl text-savannah-900 mb-3">
              Thank you — your observation has entered the review process
            </h2>
            <p className="text-charcoal-600 leading-relaxed mb-2">
              It has been recorded as <strong className="text-savannah-800">Submitted</strong>.
              A reviewer must assess it before it can be verified and considered for publication.
              It is not publicly visible at this stage.
            </p>
            <p className="text-sm text-charcoal-500 leading-relaxed mb-6">
              You can follow its review status on your observations page.
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => navigate('/participate/my-observations')} className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors">
                Track my observations
              </button>
              <button type="button" onClick={() => setSubmittedId(null)} className="inline-flex items-center gap-2 rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-700 hover:bg-savannah-50 transition-colors">
                Submit another
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const form = new FormData(event.currentTarget);
    const groupValue = String(form.get('group_size') ?? '').trim();
    const groupSize = groupValue ? Number(groupValue) : null;
    const payload = {
      species: String(form.get('species') ?? '').trim(),
      broad_area: String(form.get('broad_area') ?? '').trim(),
      observed_on: String(form.get('observed_on') ?? ''),
      group_size: groupSize,
      behavior: String(form.get('behavior') ?? '').trim(),
      description: String(form.get('description') ?? '').trim(),
    };

    if (!SPECIES.includes(payload.species as (typeof SPECIES)[number])) {
      setFormError('Select one of the supported migration species.');
      return;
    }
    if (!payload.broad_area || !payload.observed_on || !payload.description) {
      setFormError('Please complete all required fields.');
      return;
    }
    if (groupSize !== null && (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 1000000)) {
      setFormError('Estimated group size must be a whole number between 1 and 1,000,000.');
      return;
    }

    mutation.mutate(payload, {
      onSuccess: (row) => setSubmittedId(row.id),
      onError: (error) => setFormError(error.message || 'Submission failed. Please try again.'),
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Participate"
        title="Submit a Wildlife Observation"
        lede="Share a genuine, first-hand sighting of a migration species. Every report enters a review process; only verified, non-sensitive observations can appear in the public feed."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
          {formError && (
            <div className="flex gap-2.5 rounded-lg border border-earth-300 bg-earth-50 p-3.5" role="alert">
              <AlertCircle className="h-4 w-4 text-earth-700 shrink-0 mt-0.5" />
              <p className="text-sm text-charcoal-700">{formError}</p>
            </div>
          )}

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">What did you see?</h2>
            <div>
              <label htmlFor="species" className={labelCls}>Species (required)</label>
              <select id="species" name="species" required className={inputCls} defaultValue="">
                <option value="" disabled>Select a species</option>
                {SPECIES.map((species) => <option key={species} value={species}>{species}</option>)}
              </select>
              <p className="mt-1.5 text-xs text-charcoal-500">
                This submission channel currently accepts the four species listed above. The review team will assess the report before publication.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="observed_on" className={labelCls}>Date seen (required)</label>
                <input id="observed_on" name="observed_on" type="date" required max={today} className={inputCls} />
              </div>
              <div>
                <label htmlFor="group_size" className={labelCls}>Estimated number (optional)</label>
                <input id="group_size" name="group_size" type="number" min={1} max={1000000} step={1} className={inputCls} placeholder="e.g. 12" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">Where did you see it?</h2>
            <div>
              <label htmlFor="broad_area" className={labelCls}>Broad area or region (required)</label>
              <input id="broad_area" name="broad_area" required maxLength={160} className={inputCls} placeholder="e.g. Maasai Mara ecosystem, Narok County" />
              <p className="mt-1.5 text-xs text-charcoal-500">
                Share a regional or county-level description only. Do not submit GPS coordinates, precise animal locations, nesting or den sites, or other sensitive wildlife locations.
              </p>
            </div>
            <div className="flex gap-3 rounded-xl border border-gold-200 bg-gold-50 p-4">
              <ShieldCheck className="h-5 w-5 shrink-0 text-earth-700" />
              <p className="text-xs leading-relaxed text-charcoal-700">
                This form deliberately does not collect exact coordinates. Location precision is restricted to protect wildlife and reduce disturbance.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">Describe the sighting</h2>
            <div>
              <label htmlFor="behavior" className={labelCls}>Behaviour observed (optional)</label>
              <input id="behavior" name="behavior" maxLength={300} className={inputCls} placeholder="e.g. Grazing, moving across open grassland" />
            </div>
            <div>
              <label htmlFor="description" className={labelCls}>What did you observe? (required)</label>
              <textarea id="description" name="description" required maxLength={1500} rows={5} className={inputCls} placeholder="Describe what you personally observed. Include relevant habitat and conditions, without revealing sensitive wildlife locations." />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={mutation.isPending} className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-8 py-3.5 text-sm font-semibold text-sand-50 hover:bg-savannah-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
              <Send className="h-4 w-4" />
              {mutation.isPending ? 'Submitting…' : 'Submit observation'}
            </button>
            <p className="text-xs text-charcoal-500 max-w-sm leading-relaxed">
              By submitting you confirm this is a genuine, first-hand observation. False reports harm the review process and the platform’s credibility.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}
