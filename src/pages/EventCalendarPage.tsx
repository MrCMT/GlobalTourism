import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Globe2, ShieldCheck } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../services/supabase/client';
import { KENYA_EXPERIENCE_DAYS } from '../data/kenya-experience';

type PublishedActivity = {
  id: string;
  title: string;
  description: string | null;
  activity_category: string | null;
  venue_name: string | null;
  starts_at: string | null;
  ends_at: string | null;
};

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const JULY_DAYS = Array.from({ length: 35 }, (_, index) => index < 3 ? null : index - 2).filter(day => day === null || day <= 31);

function formatNairobiDate(value: string) {
  return new Date(value).toLocaleString('en-KE', {
    timeZone: 'Africa/Nairobi',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function EventCalendarPage() {
  const edition = useQuery({
    queryKey: ['kenya-2027-edition-calendar'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('editions')
        .select('id,edition_name,edition_year,start_date,end_date,status')
        .eq('edition_year', 2027)
        .eq('edition_type', 'national')
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const programme = useQuery({
    queryKey: ['kenya-2027-published-programme', edition.data?.id],
    enabled: Boolean(edition.data?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('programme_activities')
        .select('id,title,description,activity_category,venue_name,starts_at,ends_at')
        .eq('edition_id', edition.data!.id)
        .eq('publication_status', 'published')
        .order('starts_at', { ascending: true, nullsFirst: false })
        .limit(100);
      if (error) throw error;
      return (data ?? []) as PublishedActivity[];
    },
  });

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#202820]">
      <section className="bg-[#101813] text-[#f7f4ec]">
        <div className="mx-auto grid max-w-6xl gap-7 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#d2ad61]">THE KENYA EXPERIENCE · 23–25 JULY 2027</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">The programme.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75">Three days provide the framework for Kenya’s inaugural national presentation. Confirmed activities will appear here only after they have been formally approved and published.</p>
          </div>
          <Link to="/editions/kenya-2027" className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#e6c77e] underline underline-offset-4">Return to the Kenya Experience <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <section className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="border border-[#dedbd2] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Event dates</p><h2 className="mt-1 font-serif text-2xl">July 2027</h2></div>
              <CalendarDays className="h-6 w-6 text-[#98702c]" />
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map(day => <div key={day} className="py-1 text-[10px] font-bold uppercase text-[#777366]">{day}</div>)}
              {JULY_DAYS.map((day, index) => <div key={index} className={`flex min-h-9 items-center justify-center rounded text-xs ${day === 23 ? 'border border-[#c7a45d] font-bold text-[#172116]' : day === 24 ? 'bg-[#172116] font-bold text-white' : day === 25 ? 'bg-[#e9dfca] font-semibold text-[#45483e]' : 'text-[#777366]'}`}>{day}</div>)}
            </div>
            <div className="mt-4 space-y-2 border-t border-[#eeeae1] pt-3 text-[11px] text-[#5e604f]">
              <p><strong>23 July · Friday</strong> — The Inaugural</p>
              <p><strong>24 July · Saturday</strong> — THE KENYA MOMENT</p>
              <p><strong>25 July · Sunday</strong> — The Story Continues</p>
            </div>
          </div>
          <div className="flex flex-col justify-center border border-[#dedbd2] bg-white p-5 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">The three-day framework</p>
            <h2 className="mt-2 max-w-xl font-serif text-3xl leading-tight">A national story, told in three chapters.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#626b61]">The day themes describe the intended character of the gathering. They are editorial direction, not a confirmed running order. Venues, speakers, activities, timings and access arrangements will be shown as confirmed only when approved.</p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold">
              <Link to="/editions/kenya-2027" className="text-[#76591f] underline underline-offset-4">The Kenya Experience</Link>
              <Link to="/editions/kenya-2027/attend" className="text-[#76591f] underline underline-offset-4">Attendance information</Link>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Intended day themes</p><h2 className="mt-1 font-serif text-2xl">Three days. One shared experience.</h2></div>
          <div className="grid gap-3 md:grid-cols-3">
            {KENYA_EXPERIENCE_DAYS.map((day, index) => <article key={day.id} className={`border p-4 ${index === 1 ? 'border-[#c7a45d] bg-[#f4eedf]' : 'border-[#dedbd2] bg-white'}`}>
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#98702c]">{day.dateLabel}</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#667064]">{day.chapter}</p>
              <h3 className="mt-1 font-serif text-xl">{day.theme}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#626b61]">{day.calendarDescription}</p>
              <ul className="mt-3 space-y-2">{day.calendarPoints.map(point => <li key={point} className="flex gap-2 text-[11px] leading-relaxed text-[#555f54]"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bd974e]" />{point}</li>)}</ul>
              {index === 1 && <Link to="/editions/kenya-2027#kenya-moment" className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold text-[#76591f] underline">THE KENYA MOMENT <ArrowRight className="h-3 w-3" /></Link>}
            </article>)}
          </div>
        </section>

        <section className="mt-9 border border-[#dedbd2] bg-white p-5 sm:p-7" aria-labelledby="confirmed-programme-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#98702c]">Official schedule</p><h2 id="confirmed-programme-heading" className="mt-1 font-serif text-2xl">Confirmed programme activities</h2></div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#667064]">Published entries only</span>
          </div>
          {edition.isLoading || programme.isLoading ? <div className="mt-5 h-20 animate-pulse bg-[#f1efe9]" /> :
            edition.error || programme.error ? <div className="mt-5 border border-[#e4d7b8] bg-[#faf6eb] p-4 text-sm text-[#5f5a4b]">The official programme could not be loaded. Please try again later; this page does not substitute draft information for confirmed activities.</div> :
            !edition.data ? <div className="mt-5 border border-dashed border-[#d8d2c4] bg-[#faf9f5] p-5"><h3 className="font-serif text-lg">Edition details are being prepared.</h3><p className="mt-1 text-sm text-[#687066]">The national edition record is not currently available.</p></div> :
            programme.data?.length ? <div className="mt-5 divide-y divide-[#eeeae1]">{programme.data.map(activity => <article key={activity.id} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_220px]">
              <div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#98702c]">{activity.activity_category || 'Programme activity'}</p><h3 className="mt-1 font-serif text-lg">{activity.title}</h3>{activity.description && <p className="mt-1 text-sm leading-relaxed text-[#626b61]">{activity.description}</p>}</div>
              <div className="text-xs leading-relaxed text-[#626b61] sm:text-right">{activity.starts_at ? <p className="font-semibold text-[#293329]">{formatNairobiDate(activity.starts_at)}</p> : <p>Timing to be announced</p>}{activity.ends_at && <p>Ends {formatNairobiDate(activity.ends_at)}</p>}{activity.venue_name && <p className="mt-1">{activity.venue_name}</p>}</div>
            </article>)}</div> :
            <div className="mt-5 border border-dashed border-[#d8d2c4] bg-[#faf9f5] p-5">
              <h3 className="font-serif text-lg">The official programme is in development.</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#687066]">No activities have been published for this edition yet. The programme team is developing the schedule. Proposed concepts and draft activities are intentionally not displayed as confirmed events.</p>
            </div>
          }
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-2">
          <article className="border border-[#dedbd2] bg-white p-4"><Globe2 className="h-5 w-5 text-[#98702c]" /><h3 className="mt-2 font-serif text-lg">A shared national stage</h3><p className="mt-1 text-xs leading-relaxed text-[#626b61]">A platform for Kenya’s regions, communities, institutions and contributors, subject to confirmed participation arrangements.</p></article>
          <article className="border border-[#dedbd2] bg-white p-4"><ShieldCheck className="h-5 w-5 text-[#98702c]" /><h3 className="mt-2 font-serif text-lg">Responsible witnessing</h3><p className="mt-1 text-xs leading-relaxed text-[#626b61]">Event registration is separate from entry to national parks, reserves and conservancies. Protected-area access follows the relevant authorities’ requirements.</p></article>
        </section>
      </main>
    </div>
  );
}
