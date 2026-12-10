import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Mail, Phone, Building2, Globe2 } from 'lucide-react';
import { useOrganisationProfile } from '../hooks/useOrganisationProfile';



export function ContactPage() {
  const { data: organisation, isLoading, isError } = useOrganisationProfile();
  const phoneNumbers = organisation?.phone_numbers?.length ? organisation.phone_numbers : (organisation?.official_phone ? [organisation.official_phone] : []);
  const contactItems = [
    ...(organisation?.official_email ? [{ icon: Mail, label: 'Email', value: organisation.official_email, href: `mailto:${organisation.official_email}`, note: 'General enquiries and correspondence' }] : []),
    ...phoneNumbers.map((phone, index) => ({ icon: Phone, label: phoneNumbers.length > 1 ? `Telephone ${index + 1}` : 'Telephone', value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}`, note: 'Organisation contact line' })),
  ];
  const socialLinks = Object.entries(organisation?.social_links ?? {}).filter(([, url]) => typeof url === 'string' && (url.trim().startsWith('https://') || url.trim().startsWith('http://')));
  return (
    <div className="min-h-[70vh] overflow-hidden bg-[#f7f2e8] text-[#182016]">
      <section className="relative isolate overflow-hidden bg-[#080d09] px-4 pb-16 pt-12 text-[#f8f0dc] sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_30%,rgba(215,173,70,.2),transparent_48%),linear-gradient(115deg,#080d09,#111a11_58%,#080d09)]" />
        <img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 top-1/2 -z-10 w-[min(82vw,720px)] -translate-y-1/2 opacity-[.13] sm:-right-10 sm:w-[min(62vw,760px)]" />
        <div className="mx-auto max-w-[1180px]">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/65 transition hover:text-[#f4d982]"><ArrowLeft className="h-4 w-4"/> Home</Link>
          <div className="mt-10 grid gap-9 lg:grid-cols-[1fr_.8fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e8c777]">{organisation?.trading_name ?? 'Connect with AFRICA SPECTACLE'}</p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">Let’s create<br/><span className="spectacle-gold-text">something extraordinary.</span></h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">{organisation?.profile_tagline ?? 'For general enquiries, collaboration proposals, media correspondence and questions about the inaugural 2027 experience, connect with our team.'}</p>
            </div>
            <div className="relative rounded-2xl border border-[#e8c777]/45 bg-[#111a12]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,.48)] backdrop-blur-xl sm:p-7 lg:-mb-20 lg:mt-8">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#f7e7ad] to-transparent"/>
              <p className="text-[9px] font-extrabold uppercase tracking-[.28em] text-[#e8c777]">Contact our team</p>
              <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">We’d be glad to hear from you.</h2>
              <div className="mt-6 space-y-3">
                {contactItems.map(({icon:Icon,label,value,href,note}) => <a key={label} href={href} className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-white/[.035] p-4 transition hover:border-[#e8c777]/60 hover:bg-white/[.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c777]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8c777]/40 bg-[#d7ad46]/10 text-[#f0d58c]"><Icon className="h-4 w-4"/></span>
                  <span className="min-w-0"><span className="block text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e8c777]">{label}</span><span className="mt-1 block break-all text-sm font-semibold text-white sm:text-base">{value}</span><span className="mt-1 block text-[10px] text-white/50">{note}</span></span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#e8c777] transition group-hover:-translate-y-1 group-hover:translate-x-1"/>
                </a>)}
                {isLoading && <p className="text-sm text-white/65">Loading organisation contact details…</p>}
                {isError && <p role="status" className="text-sm text-white/65">Contact details are temporarily unavailable. Please try again shortly.</p>}
                {!isLoading && !isError && contactItems.length === 0 && <p className="text-sm text-white/65">Contact details will be published here when available.</p>}
              </div>
              {socialLinks.length > 0 && <div className="mt-5 border-t border-white/10 pt-4"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#e8c777]">Official social channels</p><div className="mt-3 flex flex-wrap gap-3">{socialLinks.map(([platform, url]) => <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#e8c777]/35 px-3 py-2 text-xs font-semibold capitalize text-white/85 transition hover:border-[#e8c777] hover:text-[#f4d982]">{platform}</a>)}</div></div>}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-24">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-2 lg:gap-7">
          <article className="rounded-2xl border border-[#d6c9a9] bg-white/80 p-6 shadow-[0_12px_36px_rgba(48,37,16,.06)] sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c49a42]/40 bg-[#f4ead1] text-[#8d6828]"><Building2 className="h-5 w-5"/></span>
            <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#a77c2e]">Organisation location</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">{organisation?.physical_address ?? 'Location details to be confirmed'}</h2>
            {organisation?.town && <p className="mt-3 text-sm leading-relaxed text-[#6c6859]">{organisation.town}, Kenya</p>}
            {organisation?.postal_address && <div className="mt-5 border-t border-[#d6c9a9] pt-4">
              <p className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#a77c2e]">Postal address</p>
              <p className="mt-2 text-sm font-semibold text-[#292d23]">{organisation.postal_address}</p>
            </div>}
            <p className="mt-4 text-[10px] leading-relaxed text-[#8b8575]">{organisation?.description ?? 'Final office and postal details will be confirmed before publication.'}</p>
          </article>
          <article className="flex flex-col justify-between rounded-2xl border border-[#d6c9a9] bg-[#eee5d2] p-6 sm:p-8">
            <div><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c49a42]/40 bg-white/70 text-[#8d6828]"><Globe2 className="h-5 w-5"/></span><p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#a77c2e]">{organisation?.trading_name ?? 'A global platform founded in Africa'}</p><h2 className="mt-2 font-serif text-3xl sm:text-4xl">One continent. A world of connections.</h2><p className="mt-4 text-sm leading-relaxed text-[#6c6859]">Kenya is the permanent founding home of AFRICA SPECTACLE. Our relationships and experiences are intended to connect communities, destinations and partners across Africa and internationally.</p></div>
            <Link to="/participate" className="mt-8 inline-flex min-h-11 items-center gap-2 self-start border-b border-[#a77c2e] pb-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#6f501d]">Explore participation pathways <ArrowUpRight className="h-4 w-4"/></Link>
          </article>
        </div>
        <div className="mx-auto mt-9 max-w-[1180px] rounded-xl border border-[#d6c9a9] bg-white/55 p-5 text-xs leading-relaxed text-[#6c6859] sm:p-6">For visitor participation, partner and sponsor interest, media accreditation or institutional collaboration, please use the relevant pathway on our website. We will publish final office and postal details once formally confirmed.</div>
      </section>
    </div>
  );
}
