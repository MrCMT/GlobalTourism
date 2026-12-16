import { FormEvent, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { COUNTRY_CALLING_CODES } from '../data/country-calling-codes';

type ApplicationType = 'visitor' | 'partner' | 'sponsor' | 'media' | 'institution';

type FormState = {
  application_type: ApplicationType;
  full_name: string;
  email: string;
  phone: string;
  organisation_name: string;
  country_code: string;
  county: string;
  participant_count: number;
  role_title: string;
  category: string;
  website: string;
  message: string;
  privacy_consent: boolean;
  company_website: string;
};

const EMPTY_FORM: FormState = {
  application_type: 'visitor',
  full_name: '',
  email: '',
  phone: '',
  organisation_name: '',
  country_code: 'KE',
  county: '',
  participant_count: 1,
  role_title: '',
  category: '',
  website: '',
  message: '',
  privacy_consent: false,
  company_website: '',
};

const PATHWAYS: { value: ApplicationType; label: string; description: string }[] = [
  { value: 'visitor', label: 'Visitor enquiry', description: 'General questions and group participation enquiries. For a Saturday attendance request, use the Attend page.' },
  { value: 'partner', label: 'Partner', description: 'Tourism operators, accommodation, transport, conservation and service providers.' },
  { value: 'sponsor', label: 'Sponsor', description: 'Companies, brands, foundations and prospective commercial supporters.' },
  { value: 'media', label: 'Media', description: 'Broadcasters, journalists, production teams, photographers and creators.' },
  { value: 'institution', label: 'Institution', description: 'Counties, public institutions, schools, universities and associations.' },
];

const CATEGORIES: Record<ApplicationType, string[]> = {
  visitor: ['Individual', 'Family', 'School group', 'Community group', 'International visitor', 'Other'],
  partner: ['Tour operator', 'Accommodation', 'Transport', 'Conservation', 'Travel service', 'Technology', 'Food and beverage', 'Other'],
  sponsor: ['Presenting sponsor', 'Corporate sponsor', 'Foundation', 'In-kind support', 'Other'],
  media: ['Television / broadcaster', 'Radio', 'Print / digital news', 'Production company', 'Photography / video', 'Creator / influencer', 'Other'],
  institution: ['National government', 'County government', 'School', 'University / college', 'Association', 'Conservation organisation', 'Community organisation', 'Other'],
};

const COUNTIES = [
  'Baringo','Bomet','Bungoma','Busia','Elgeyo-Marakwet','Embu','Garissa','Homa Bay','Isiolo','Kajiado',
  'Kakamega','Kericho','Kiambu','Kilifi','Kirinyaga','Kisii','Kisumu','Kitui','Kwale','Laikipia',
  'Lamu','Machakos','Makueni','Mandera','Marsabit','Meru','Migori','Mombasa','Murang’a','Nairobi',
  'Nakuru','Nandi','Narok','Nyamira','Nyandarua','Nyeri','Samburu','Siaya','Taita-Taveta','Tana River',
  'Tharaka-Nithi','Trans Nzoia','Turkana','Uasin Gishu','Vihiga','Wajir','West Pokot',
];

export function ParticipationPage() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const selectedCountry = COUNTRY_CALLING_CODES.find((item) => item.iso2 === form.country_code) ?? COUNTRY_CALLING_CODES.find((item) => item.iso2 === 'KE')!;
  const localPhoneDigits = form.phone.replace(/\D/g, '').replace(/^0+/, '');
  const phoneE164 = localPhoneDigits ? selectedCountry.dialCode + localPhoneDigits : '';

  const pathway = useMemo(
    () => PATHWAYS.find((item) => item.value === form.application_type)!,
    [form.application_type],
  );
  const organisationRequired = form.application_type !== 'visitor';
  const messageRequired = ['sponsor', 'media', 'institution'].includes(form.application_type);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function changePathway(value: ApplicationType) {
    setForm((current) => ({ ...current, ...EMPTY_FORM, application_type: value, country_code: current.country_code }));
    setErrorMessage('');
    setReference('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setReference('');

    if (!form.privacy_consent) {
      setErrorMessage('Please read and accept the privacy notice before submitting.');
      return;
    }
    if (organisationRequired && !form.organisation_name.trim()) {
      setErrorMessage('Please enter your organisation or institution name.');
      return;
    }
    if (messageRequired && !form.message.trim()) {
      setErrorMessage('Please describe your proposed participation.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('public-interest-intake', {
        body: { ...form, phone: phoneE164 || null, calling_code: selectedCountry.dialCode },
      });
      if (error) throw error;
      if (!data?.accepted || !data?.reference) {
        throw new Error(data?.error || 'The application service returned an unexpected response.');
      }
      setReference(data.reference as string);
      setForm(EMPTY_FORM);
    } catch (error) {
      let message = error instanceof Error ? error.message : 'We could not submit your application. Please try again.';
      const context = (error as { context?: Response } | null)?.context;
      if (context && typeof context.json === 'function') {
        try {
          const responseBody = await context.json() as { error?: string };
          if (responseBody.error) message = responseBody.error;
        } catch {
          // Keep the original network or invocation error.
        }
      }
      setErrorMessage(message.includes('Failed to fetch')
        ? 'The application service could not be reached. Please check your connection and try again.'
        : message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[70vh] bg-sand-50">
      <section className="bg-savannah-950 px-4 py-14 text-sand-50 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link to="/attend" className="inline-flex items-center gap-2 text-sm text-sand-200 hover:text-gold-200"><ArrowLeft className="h-4 w-4" /> Participation information</Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[.3em] text-gold-300">AFRICA SPECTACLE · INAUGURAL 2027</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">Make a contribution to AFRICA SPECTACLE.</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand-100/80">Use this form for general visitor enquiries and proposals from partners, sponsors, media organisations and institutions. For a Saturday attendance request, use the dedicated Attend page.</p>
          <p className="mt-5 text-sm text-gold-100">An independent platform founded in Africa, with its inaugural public experience in Kenya in July 2027.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <Link to="/attend" className="border border-white/25 bg-white/[.04] p-4 transition hover:border-[#e5c579]"><span className="text-[9px] font-bold uppercase tracking-[.18em] text-gold-300">Visitors</span><strong className="mt-2 block font-serif text-xl">Attend Kenya 2027</strong><span className="mt-2 block text-xs leading-relaxed text-sand-100/70">Follow the visitor information and attendance-request journey.</span></Link>
            <Link to="/vote/next-africa-destination" className="border border-white/25 bg-white/[.04] p-4 transition hover:border-[#e5c579]"><span className="text-[9px] font-bold uppercase tracking-[.18em] text-gold-300">Public voice</span><strong className="mt-2 block font-serif text-xl">The World Chooses</strong><span className="mt-2 block text-xs leading-relaxed text-sand-100/70">Review the advisory destination-vote campaign and its launch status.</span></Link>
            <Link to="/host/bid" className="border border-white/25 bg-white/[.04] p-4 transition hover:border-[#e5c579]"><span className="text-[9px] font-bold uppercase tracking-[.18em] text-gold-300">National governments</span><strong className="mt-2 block font-serif text-xl">Bid to Host</strong><span className="mt-2 block text-xs leading-relaxed text-sand-100/70">Restricted to representatives authorised by the Secretariat.</span></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <aside className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-earth-600">Choose your pathway</p>
            <h2 className="mt-2 font-serif text-2xl text-savannah-950">There is a place for you.</h2>
          </div>
          <div className="space-y-3">
            {PATHWAYS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => changePathway(item.value)}
                aria-pressed={form.application_type === item.value}
                className={`w-full rounded-xl border p-4 text-left transition ${form.application_type === item.value ? 'border-gold-500 bg-gold-50 shadow-sm' : 'border-savannah-200 bg-white hover:border-gold-300'}`}
              >
                <span className="flex items-center justify-between font-semibold text-savannah-950">{item.label}{form.application_type === item.value && <CheckCircle2 className="h-4 w-4 text-earth-700" />}</span>
                <span className="mt-1 block text-sm leading-relaxed text-charcoal-600">{item.description}</span>
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-savannah-200 bg-white p-5">
            <ShieldCheck className="h-6 w-6 text-savannah-700" />
            <h3 className="mt-3 font-semibold text-savannah-950">Your submission is private.</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">Applications are stored for authorised review. They are not publicly listed, and submitting an expression of interest does not confirm a booking, sponsorship, accreditation or partnership.</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-savannah-200 bg-white p-6 shadow-sm sm:p-8">
          {reference ? (
            <div className="py-10 text-center" role="status" aria-live="polite">
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-700" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[.25em] text-earth-600">Submission received</p>
              <h2 className="mt-2 font-serif text-3xl text-savannah-950">Thank you for joining us.</h2>
              <p className="mt-3 text-sm text-charcoal-600">Your expression of interest has been received and is awaiting review.</p>
              <p className="mt-5 inline-flex rounded-lg bg-sand-100 px-4 py-3 font-mono text-sm font-semibold text-savannah-900">Reference: {reference}</p>
              <p className="mt-5 text-xs text-charcoal-500">Please save this reference for your records.</p>
              <button type="button" onClick={() => { setReference(''); setForm(EMPTY_FORM); }} className="mt-7 inline-flex items-center gap-2 rounded-full bg-savannah-900 px-6 py-3 text-sm font-semibold text-white hover:bg-savannah-800">Submit another expression of interest <ArrowRight className="h-4 w-4" /></button>
            </div>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-[.25em] text-earth-600">{pathway.label} expression of interest</p>
              <h2 className="mt-2 font-serif text-2xl text-savannah-950">Tell us about yourself.</h2>
              <p className="mt-2 text-sm text-charcoal-600">Fields marked with * are required. Please do not submit payment details or sensitive personal information.</p>

              <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company_website">Leave this field empty</label>
                  <input id="company_website" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={(event) => update('company_website', event.target.value)} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name *" htmlFor="full_name">
                    <input id="full_name" required minLength={2} maxLength={120} autoComplete="name" value={form.full_name} onChange={(event) => update('full_name', event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Email address *" htmlFor="email">
                    <input id="email" type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Telephone" htmlFor="phone">
                    <div className="mt-1 flex gap-2"><span className="inline-flex items-center rounded-lg border border-savannah-300 bg-sand-50 px-3 text-sm font-semibold">{selectedCountry.dialCode}</span><input id="phone" type="tel" inputMode="numeric" maxLength={24} autoComplete="tel-national" placeholder="7XX XXX XXX" value={form.phone} onChange={(event) => update('phone', event.target.value)} className={inputClass + " mt-0"} /></div><span className="mt-1 block text-xs text-charcoal-500">Saved as {phoneE164 || "Add a number if you wish to be contacted by phone."}</span>
                  </Field>
                  <Field label="Country *" htmlFor="country_code">
                    <select id="country_code" required value={form.country_code} onChange={(event) => update('country_code', event.target.value === 'OTHER' ? 'OT' : event.target.value)} className={inputClass}>
                      {COUNTRY_CALLING_CODES.map((item) => <option key={item.iso2} value={item.iso2}>{item.name} ({item.dialCode})</option>)}
                    </select>
                  </Field>
                  {organisationRequired && <Field label="Organisation / institution *" htmlFor="organisation_name">
                    <input id="organisation_name" required maxLength={180} autoComplete="organization" value={form.organisation_name} onChange={(event) => update('organisation_name', event.target.value)} className={inputClass} />
                  </Field>}
                  <Field label={form.application_type === 'visitor' ? 'County (if in Kenya)' : 'County / operating location'} htmlFor="county">
                    <select id="county" value={form.county} onChange={(event) => update('county', event.target.value)} className={inputClass}>
                      <option value="">Select county (optional)</option>
                      {COUNTIES.map((county) => <option key={county} value={county}>{county}</option>)}
                    </select>
                  </Field>
                  {(form.application_type === 'visitor' || form.application_type === 'institution') && <Field label="Expected group size *" htmlFor="participant_count">
                    <input id="participant_count" type="number" required min={1} max={1000} step={1} value={form.participant_count} onChange={(event) => update('participant_count', Number(event.target.value))} className={inputClass} />
                  </Field>}
                  {form.application_type !== 'visitor' && <Field label="Your role / position" htmlFor="role_title">
                    <input id="role_title" maxLength={120} value={form.role_title} onChange={(event) => update('role_title', event.target.value)} className={inputClass} />
                  </Field>}
                  <Field label="Participation category" htmlFor="category">
                    <select id="category" value={form.category} onChange={(event) => update('category', event.target.value)} className={inputClass}>
                      <option value="">Select a category (optional)</option>
                      {CATEGORIES[form.application_type].map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </Field>
                  {form.application_type !== 'visitor' && <Field label="Organisation website" htmlFor="website">
                    <input id="website" type="url" maxLength={300} placeholder="https://" value={form.website} onChange={(event) => update('website', event.target.value)} className={inputClass} />
                  </Field>}
                </div>

                <Field label={messageRequired ? 'Tell us how you would like to participate *' : 'Additional information (optional)'} htmlFor="message">
                  <textarea id="message" required={messageRequired} maxLength={4000} rows={5} value={form.message} onChange={(event) => update('message', event.target.value)} className={inputClass} placeholder="Share your interests, proposed contribution or questions." />
                  <span className="mt-1 block text-right text-xs text-charcoal-400">{form.message.length}/4000</span>
                </Field>

                <label className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-700">
                  <input type="checkbox" required checked={form.privacy_consent} onChange={(event) => update('privacy_consent', event.target.checked)} className="mt-1 h-4 w-4 rounded border-savannah-300 text-savannah-800 focus:ring-gold-400" />
                  <span>I consent to AFRICA SPECTACLE using the information I provide to assess and manage this expression of interest, as explained in the <Link to="/privacy" className="font-semibold text-savannah-800 underline">Privacy Notice</Link>. I understand that this is not a ticket, booking, accreditation or confirmed partnership. *</span>
                </label>

                {errorMessage && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{errorMessage}</p>}

                <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-savannah-950 transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                  {submitting ? 'Submitting securely…' : 'Submit expression of interest'} <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-xs leading-relaxed text-charcoal-500">This form records an expression of interest. It does not issue a ticket or confirm accreditation, sponsorship or partnership.</p>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

const inputClass = 'mt-1 w-full rounded-lg border border-savannah-300 bg-white px-3 py-2.5 text-sm text-charcoal-900 outline-none transition placeholder:text-charcoal-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-200';

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return <div className="min-w-0"><label htmlFor={htmlFor} className="block text-sm font-medium text-savannah-900">{label}</label>{children}</div>;
}
