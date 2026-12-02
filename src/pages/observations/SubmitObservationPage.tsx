import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Inbox } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { LoadingState, ErrorState } from '../../components/common/States';
import { useAuth } from '../../hooks/useAuth';
import { useCounties } from '../../hooks/useCounties';
import { useSubmitObservation } from '../../hooks/useObservations';

const inputCls =
  'w-full rounded-lg border border-savannah-200 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400';
const labelCls = 'block text-sm font-semibold text-savannah-900 mb-1.5';

export function SubmitObservationPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const { data: counties, isLoading: countiesLoading, error: countiesError } = useCounties();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const mutation = useSubmitObservation(() => undefined);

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
              honest: every report is traceable to its submitter, and only verified observations
              ever appear publicly.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/auth/sign-in"
                className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/auth/sign-up"
                className="inline-flex items-center gap-2 rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-700 hover:bg-savannah-50 transition-colors"
              >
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
              It now has the status <strong className="text-savannah-800">Submitted</strong>. A
              reviewer will check it before it can be marked verified and published. It is not
              publicly visible at this stage.
            </p>
            <p className="text-sm text-charcoal-500 leading-relaxed mb-6">
              You can follow its status at any time on your observations page.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/participate/my-observations')}
                className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors"
              >
                Track my observations
              </button>
              <button
                onClick={() => setSubmittedId(null)}
                className="inline-flex items-center gap-2 rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-700 hover:bg-savannah-50 transition-colors"
              >
                Submit another
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const form = new FormData(e.currentTarget);
    const countyVal = form.get('county_id');
    const latVal = form.get('latitude');
    const lngVal = form.get('longitude');
    const groupVal = form.get('group_size');

    const payload = {
      species_text: String(form.get('species_text') ?? '').trim(),
      county_id: countyVal ? Number(countyVal) : null,
      location_text: String(form.get('location_text') ?? '').trim(),
      latitude: latVal ? Number(latVal) : null,
      longitude: lngVal ? Number(lngVal) : null,
      observed_on: String(form.get('observed_on') ?? ''),
      group_size: groupVal ? Number(groupVal) : null,
      behavior: String(form.get('behavior') ?? '').trim(),
      description: String(form.get('description') ?? '').trim(),
      photo_url: String(form.get('photo_url') ?? '').trim(),
    };

    if (!payload.species_text || !payload.location_text || !payload.observed_on || !payload.description) {
      setFormError('Please complete all required fields.');
      return;
    }
    if (Number.isNaN(payload.latitude) || Number.isNaN(payload.longitude) || Number.isNaN(payload.group_size)) {
      setFormError('Counts and coordinates must be numbers.');
      return;
    }
    if (payload.group_size !== null && (payload.group_size < 1 || payload.group_size > 1000000)) {
      setFormError('Group size should be a realistic count.');
      return;
    }

    mutation.mutate(payload, {
      onSuccess: (row) => setSubmittedId(row.id),
      onError: (err) => setFormError(err.message || 'Submission failed. Please try again.'),
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Participate"
        title="Submit a Wildlife Observation"
        lede="Share what you saw. Your report enters a review process — it will show as Submitted until a reviewer verifies it, and only verified observations appear publicly. Please report only what you genuinely observed."
      />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
          {formError && (
            <div className="flex gap-2.5 rounded-lg border border-earth-300 bg-earth-50 p-3.5" role="alert">
              <AlertCircle className="h-4 w-4 text-earth-700 shrink-0 mt-0.5" />
              <p className="text-sm text-charcoal-700">{formError}</p>
            </div>
          )}
          {mutation.isError && !formError && (
            <div className="flex gap-2.5 rounded-lg border border-earth-300 bg-earth-50 p-3.5" role="alert">
              <AlertCircle className="h-4 w-4 text-earth-700 shrink-0 mt-0.5" />
              <p className="text-sm text-charcoal-700">
                Submission failed — please check your connection and try again.
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">What did you see?</h2>
            <div>
              <label htmlFor="species_text" className={labelCls}>
                Species (required)
              </label>
              <input
                id="species_text"
                name="species_text"
                required
                className={inputCls}
                placeholder="e.g. Wildebeest"
              />
              <p className="mt-1.5 text-xs text-charcoal-500">
                Your best identification. Reviewers will confirm or correct it.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="observed_on" className={labelCls}>
                  Date seen (required)
                </label>
                <input
                  id="observed_on"
                  name="observed_on"
                  type="date"
                  required
                  max={new Date().toISOString().slice(0, 10)}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="group_size" className={labelCls}>
                  Estimated number
                </label>
                <input
                  id="group_size"
                  name="group_size"
                  type="number"
                  min={1}
                  max={1000000}
                  className={inputCls}
                  placeholder="e.g. 12"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">Where did you see it?</h2>
            <div>
              <label htmlFor="location_text" className={labelCls}>
                Location description (required)
              </label>
              <input
                id="location_text"
                name="location_text"
                required
                className={inputCls}
                placeholder="e.g. Near the Mara River, northern Serengeti side"
              />
            </div>

            <div>
              <label htmlFor="county_id" className={labelCls}>
                Kenyan county (if applicable)
              </label>
              <select id="county_id" name="county_id" className={inputCls} defaultValue="">
                <option value="">Not in Kenya / not applicable</option>
                {countiesLoading && <option disabled>Loading counties…</option>}
                {countiesError && <option disabled>Counties unavailable</option>}
                {counties?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="latitude" className={labelCls}>
                  Latitude (optional)
                </label>
                <input
                  id="latitude"
                  name="latitude"
                  type="number"
                  step="any"
                  min={-90}
                  max={90}
                  className={inputCls}
                  placeholder="-1.406"
                />
              </div>
              <div>
                <label htmlFor="longitude" className={labelCls}>
                  Longitude (optional)
                </label>
                <input
                  id="longitude"
                  name="longitude"
                  type="number"
                  step="any"
                  min={-180}
                  max={180}
                  className={inputCls}
                  placeholder="35.008"
                />
              </div>
            </div>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              Coordinates are optional — a good description is enough. Please do not share
              precise locations of sensitive species or den and nesting sites.
            </p>
          </div>

          <div className="rounded-2xl border border-savannah-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-xl text-savannah-900">The sighting</h2>
            <div>
              <label htmlFor="behavior" className={labelCls}>
                Behaviour observed
              </label>
              <input
                id="behavior"
                name="behavior"
                className={inputCls}
                placeholder="e.g. Grazing, crossing the river, resting"
              />
            </div>

            <div>
              <label htmlFor="description" className={labelCls}>
                Description (required)
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                className={inputCls}
                placeholder="What you saw, in your own words. Details like habitat, weather, other species nearby and how close you were all help reviewers."
              />
            </div>

            <div>
              <label htmlFor="photo_url" className={labelCls}>
                Photo link (optional)
              </label>
              <input
                id="photo_url"
                name="photo_url"
                type="url"
                className={inputCls}
                placeholder="https://…"
              />
              <p className="mt-1.5 text-xs text-charcoal-500">
                Direct photo uploads will be added in a future update. If you have a hosted
                image, paste its link.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex items-center gap-2 rounded-full bg-savannah-800 px-8 py-3.5 text-sm font-semibold text-sand-50 hover:bg-savannah-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-4 w-4" />
              {mutation.isPending ? 'Submitting…' : 'Submit observation'}
            </button>
            <p className="text-xs text-charcoal-500 max-w-sm leading-relaxed">
              By submitting you confirm this is a genuine, first-hand observation. False reports
              harm the review process and the platform's credibility.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}
