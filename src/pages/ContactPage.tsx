import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const CONTACT_ITEMS = [
  { icon: Mail, label: 'Email', value: 'info@africaspectacle.com', href: 'mailto:info@africaspectacle.com', note: 'General enquiries and correspondence' },
  { icon: Phone, label: 'Telephone', value: '+254 728 538 676', href: 'tel:+254728538676', note: 'Kenya contact line' },
];

export function ContactPage() {
  return (
    <div className="min-h-[70vh] bg-[#f7f2e8] text-[#182016]">
      <section className="bg-[#0b100c] px-5 py-16 text-[#f8f0dc] sm:px-10 lg:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#f4d982]"><ArrowLeft className="h-4 w-4"/> Home</Link>
          <p className="mt-10 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#e8c777]">Connect with AFRICA SPECTACLE</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-7xl">Contact <span className="spectacle-gold-text">Us.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">For general enquiries, collaboration proposals, media correspondence and questions about the inaugural 2027 experience, reach our team through the contacts below.</p>
        </div>
      </section>
      <section className="px-5 py-14 sm:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-6 md:grid-cols-2">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, note }) => <a key={label} href={href} className="group rounded-2xl border border-[#d6c9a9] bg-white/65 p-7 transition hover:-translate-y-1 hover:border-[#bd923d] hover:shadow-xl hover:shadow-[#8d6b2a]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a77c2e]"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c49a42]/40 bg-[#f4ead1] text-[#8d6828]"><Icon className="h-5 w-5"/></span><p className="mt-6 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#a77c2e]">{label}</p><p className="mt-2 break-words font-serif text-2xl text-[#182016]">{value}</p><p className="mt-3 text-sm text-[#6c6859]">{note}</p><span className="mt-6 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#6f501d]">Get in touch <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1"/></span></a>)}
          <div className="rounded-2xl border border-[#d6c9a9] bg-[#eee5d2] p-7 md:col-span-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c49a42]/40 bg-white/70 text-[#8d6828]"><MapPin className="h-5 w-5"/></span>
            <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#a77c2e]">Founding headquarters</p>
            <h2 className="mt-2 font-serif text-3xl">Kenya</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6c6859]">Kenya is the permanent founding home and headquarters of AFRICA SPECTACLE. Individual experiences and partnerships may extend across Africa and internationally.</p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1180px] border-t border-[#d6c9a9] pt-8 text-sm leading-relaxed text-[#6c6859]">
          <p>For visitor participation, partner and sponsor interest, media accreditation or institutional collaboration, please use the relevant pathway on our website.</p>
          <Link to="/participate" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#6f501d] hover:gap-3">Explore participation pathways <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </section>
    </div>
  );
}
