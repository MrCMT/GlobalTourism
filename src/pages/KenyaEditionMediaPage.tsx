import { ArrowRight, Camera, Radio, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function KenyaEditionMediaPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#202820]">
      <section className="bg-[#101813] px-4 py-10 text-[#f7f4ec] sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#d2ad61]">THE KENYA EXPERIENCE · 23–25 JULY 2027</p>
          <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Media & live experience.</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75">The Kenya edition is being prepared for audiences in Kenya and around the world. Media access, broadcast arrangements and viewing information will be published only when formally confirmed.</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <section className="grid gap-3 md:grid-cols-3">
          <article className="border border-[#dedbd2] bg-white p-5"><Radio className="h-5 w-5 text-[#98702c]" /><p className="mt-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Global flagship</p><h2 className="mt-2 font-serif text-xl">A 30-minute programme.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">The broadcast concept includes a 30-minute global flagship programme introducing the host nation and the wider AFRICA SPECTACLE story. Production, partners, rights and schedule remain subject to approval.</p></article>
          <article className="border border-[#dedbd2] bg-white p-5"><Camera className="h-5 w-5 text-[#98702c]" /><p className="mt-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Continuous coverage</p><h2 className="mt-2 font-serif text-xl">Live coverage across the event.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">Continuous live coverage is an ambition for the three-day edition. It is not yet a confirmed broadcast commitment or a published stream schedule.</p></article>
          <article className="border border-[#dedbd2] bg-white p-5"><ShieldCheck className="h-5 w-5 text-[#98702c]" /><p className="mt-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Editorial standards</p><h2 className="mt-2 font-serif text-xl">Rights before release.</h2><p className="mt-2 text-xs leading-relaxed text-[#626b61]">Media access, contributor permissions, filming locations, wildlife safeguards and usage rights must be confirmed before publication or broadcast.</p></article>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="border border-[#dedbd2] bg-[#101813] p-6 text-[#f7f4ec] sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d2ad61]">THE KENYA MOMENT · 24 JULY 2027</p>
            <h2 className="mt-3 font-serif text-3xl">One country. One shared moment.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">The proposed signature presentation is designed around a 15-minute Kenya story and a one-minute shared global moment. It remains a creative concept, not a confirmed running order, performance booking or broadcast cue.</p>
            <Link to="/editions/kenya-2027/calendar" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#e6c77e] underline underline-offset-4">View the programme framework <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-col justify-center border border-[#dedbd2] bg-white p-6 sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98702c]">Public stream status</p>
            <h2 className="mt-2 font-serif text-2xl">Not yet scheduled.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#626b61]">There is no public live player, stream URL, broadcast partner or confirmed viewing timetable at this stage. Viewing details will appear here after agreements, rights clearance, technical rehearsal and publication approval.</p>
            <p className="mt-4 border-t border-[#eeeae1] pt-4 text-xs text-[#74786f]">Do not treat this page as confirmation that a broadcast or live stream is available.</p>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="border border-[#dedbd2] bg-white p-5"><h2 className="font-serif text-xl">For journalists and media organisations</h2><p className="mt-2 text-sm leading-relaxed text-[#626b61]">Media accreditation, editorial access and interview requests will be handled through the institutional participation pathway. Accreditation is not open until access conditions are approved.</p><Link to="/participate" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#76591f] underline">Submit a media enquiry <ArrowRight className="h-4 w-4" /></Link></article>
          <article className="border border-[#dedbd2] bg-white p-5"><h2 className="font-serif text-xl">Published media resources</h2><p className="mt-2 text-sm leading-relaxed text-[#626b61]">The central media centre holds official announcements and assets that have passed publication and rights checks. Unreleased material and draft notices are not shown publicly.</p><Link to="/media" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#76591f] underline">Open the AFRICA SPECTACLE Media Centre <ArrowRight className="h-4 w-4" /></Link></article>
        </section>
      </div>
    </main>
  );
}
