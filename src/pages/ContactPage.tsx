import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { useOrganisationProfile } from '../hooks/useOrganisationProfile';



export function ContactPage() {
  const { data: organisation, isLoading, isError } = useOrganisationProfile();
  const phoneNumbers = organisation?.phone_numbers ?? [];
  const contactItems = [
    ...(organisation?.contact_emails ?? []).map(email => ({ icon: Mail, label: email.label, value: email.address, href: `mailto:${email.address}`, note: email.purpose })),
    ...phoneNumbers.map((phone, index) => ({ icon: Phone, label: phone.label || (phoneNumbers.length > 1 ? `Telephone ${index + 1}` : 'Telephone'), value: phone.number, href: `tel:${phone.number.replace(/[^\d+]/g, '')}`, note: phone.purpose || 'Organisation contact line' })),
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
              <h1 className="mt-4 font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">Connect with<br/><span className="spectacle-gold-text">AFRICA SPECTACLE.</span></h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">{organisation?.profile_tagline ?? 'For general enquiries, partnerships, media correspondence and live event assistance, contact the appropriate team below.'}</p>
            </div>
            <div className="relative rounded-2xl border border-[#e8c777]/45 bg-[#111a12]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,.48)] backdrop-blur-xl sm:p-7 lg:-mb-20 lg:mt-8">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#f7e7ad] to-transparent"/>
              <p className="text-[9px] font-extrabold uppercase tracking-[.28em] text-[#e8c777]">Contact our team</p>
              <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">Contact the right team.</h2>
              <div className="mt-6 space-y-3">
                {contactItems.map(({icon:Icon,label,value,href,note}) => <a key={href} href={href} className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-white/[.035] p-4 transition hover:border-[#e8c777]/60 hover:bg-white/[.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c777]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8c777]/40 bg-[#d7ad46]/10 text-[#f0d58c]"><Icon className="h-4 w-4"/></span>
                  <span className="min-w-0"><span className="block text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e8c777]">{label}</span><span className="mt-1 block break-all text-sm font-semibold text-white sm:text-base">{value}</span><span className="mt-1 block text-[10px] text-white/50">{note}</span></span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#e8c777] transition group-hover:-translate-y-1 group-hover:translate-x-1"/>
                </a>)}
                {isLoading && <p className="text-sm text-white/65">Loading organisation contact details…</p>}
                {isError && <p role="status" className="text-sm text-white/65">Our contact channels could not be loaded. Please try again shortly.</p>}
                {!isLoading && !isError && contactItems.length === 0 && <p className="text-sm text-white/65">Please use the relevant participation pathway to reach the AFRICA SPECTACLE team.</p>}
              </div>
              {socialLinks.length > 0 && <div className="mt-5 border-t border-white/10 pt-4"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#e8c777]">Official social channels</p><div className="mt-3 flex flex-wrap gap-3">{socialLinks.map(([platform, url]) => <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#e8c777]/35 px-3 py-2 text-xs font-semibold capitalize text-white/85 transition hover:border-[#e8c777] hover:text-[#f4d982]">{platform}</a>)}</div></div>}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1180px] rounded-2xl border border-[#d6c9a9] bg-white/85 p-7 shadow-sm sm:p-10">
          <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#a77c2e]">Enquiries · AFRICA SPECTACLE</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl text-[#182016] sm:text-4xl">One continent. A world of connections.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6c6859]">For visitor, partnership, sponsorship, media and institutional enquiries, select the relevant pathway so your message reaches the appropriate team.</p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/participate" className="inline-flex min-h-11 items-center gap-2 border-b border-[#a77c2e] pb-2 text-sm font-extrabold uppercase tracking-[.14em] text-[#6f501d]">Partnership & institutional enquiries <ArrowUpRight className="h-4 w-4"/></Link>
            <Link to="/host-nations" className="inline-flex min-h-11 items-center gap-2 border-b border-[#a77c2e] pb-2 text-sm font-extrabold uppercase tracking-[.14em] text-[#6f501d]">Host nations & bids <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[#777366]">National candidature submissions are restricted to representatives formally authorised by the AFRICA SPECTACLE Secretariat. General enquiries do not grant bidding access.</p>
        </div>
      </section>
    </div>
  );
}
