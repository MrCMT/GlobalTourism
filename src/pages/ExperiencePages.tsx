import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, CalendarDays, Globe2, Leaf, Music2, Sprout,
  Building2, Users, Plane, BedDouble, CarFront, Newspaper, Handshake,
  ShieldCheck, Camera, HeartHandshake,
} from 'lucide-react';
import { supabase } from '../services/supabase/client';

type Row = {
  id: string;
  title?: string | null;
  description?: string | null;
  body?: string | null;
  activity_category?: string | null;
  venue_name?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
  exhibitor_name?: string | null;
  cultural_category?: string | null;
  county_id?: number | null;
  legal_name?: string | null;
  trading_name?: string | null;
  organisation_type?: string | null;
  town?: string | null;
  website?: string | null;
  name?: string | null;
  code?: string | null;
  fee_amount?: number | null;
  currency?: string | null;
  capacity?: number | null;
  property_name?: string | null;
  accommodation_type?: string | null;
  indicative_price?: number | null;
  transport_type?: string | null;
  service_area?: string | null;
  passenger_capacity?: number | null;
  audience?: string | null;
  publish_at?: string | null;
  asset_type?: string | null;
  storage_path?: string | null;
};

function PageIntro({ eyebrow, title, lede, image }: { eyebrow: string; title: string; lede: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-savannah-950 text-sand-50">
      {image && <div className="absolute inset-0 -z-10 bg-cover bg-center opacity-20" style={{ backgroundImage: `url("${image}")` }} />}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(196,148,62,.22),transparent_55%)]" />
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.34em] text-gold-300 sm:text-xs">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-sand-100/80 sm:text-lg">{lede}</p>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-earth-600">{eyebrow}</p>}
      <h2 className="font-serif text-3xl text-savannah-950 sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 leading-relaxed text-charcoal-600">{text}</p>}
    </div>
  );
}

function PillarCard({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <article className="rounded-2xl border border-savannah-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-200 bg-gold-50 text-savannah-800"><Icon className="h-5 w-5" strokeWidth={1.6} /></span>
      <h3 className="font-serif text-xl text-savannah-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{body}</p>
    </article>
  );
}

function StatusNote({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-gold-300/70 bg-gold-50 px-5 py-4 text-sm leading-relaxed text-charcoal-700">{children}</div>;
}

function EmptyPublicState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-savannah-300 bg-sand-50 p-8 text-center">
      <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-savannah-700 shadow-sm"><CalendarDays className="h-5 w-5" /></span>
      <h3 className="font-serif text-xl text-savannah-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-charcoal-600">{text}</p>
    </div>
  );
}

const DAYS = [
  { day: 'Friday', title: 'Official Inaugural Opening', body: 'The formal opening of the inaugural Kenya Spectacle, welcoming Kenyan communities and international guests into three days of celebration.', items: ['Official opening ceremony and national welcome', 'Migration storytelling and conservation experiences', 'International media and global broadcast moments'] },
  { day: 'Saturday', title: 'The Great Kenya Spectacle', body: 'The flagship mass-gathering day, designed around an ambition to welcome 50,000 people into a major celebration of Kenya, the Great Migration, culture and enterprise.', items: ['A 50,000-person attendance ambition, subject to venue and safety approvals', 'Headline national festival, culture, music, food and family experiences', 'Agriculture, innovation, tourism and investment showcases'] },
  { day: 'Sunday', title: 'Official Closing Celebration', body: 'The formal closing of the inaugural event, celebrating communities, visitors, conservation partners and the shared experience.', items: ['Official closing ceremony and celebration', 'County and community showcases', 'A final invitation to explore and stay longer in Kenya'] },
];

export function GreatExperiencePage() {
  const programme = useQuery({
    queryKey: ['public-programme-activities'],
    queryFn: async () => {
      const { data, error } = await supabase.from('programme_activities').select('id,title,description,activity_category,venue_name,starts_at,ends_at').eq('publication_status', 'published').order('starts_at', { ascending: true }).limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  return (
    <div>
      <PageIntro eyebrow="Africa Spectacle · Inaugural 2027" title="Three days. One country. A world of experiences." lede="The Great Kenya Experience is conceived as a national and global gathering around the Great Migration — and a wider invitation to discover Kenya's people, culture, landscapes, productive economy and possibilities." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <StatusNote><strong>Programme status: in development.</strong> The founding model connects a Nairobi flagship festival, authorised Mara-region experiences, county participation and a global digital stage. The 23–25 July 2027 dates are fixed. The specific Nairobi venue, performers, partners, access arrangements and individual activities will be published after formal confirmation.</StatusNote>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {DAYS.map((day) => (
            <article key={day.day} className="overflow-hidden rounded-2xl border border-savannah-200 bg-white shadow-sm">
              <div className="bg-savannah-950 p-6 text-sand-50">
                <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-gold-300">{day.day}</p>
                <h2 className="mt-2 font-serif text-2xl">{day.title}</h2>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-charcoal-600">{day.body}</p>
                <ul className="mt-5 space-y-3">{day.items.map((item) => <li key={item} className="flex gap-2 text-sm text-charcoal-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />{item}</li>)}</ul>
                <span className="mt-6 inline-flex rounded-full border border-gold-300 bg-gold-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-earth-700">Proposed framework</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <SectionHeading eyebrow="Published programme" title="Confirmed activities" text="Only activities formally published by the event team appear in this section." />
          {programme.isLoading ? <div className="h-28 animate-pulse rounded-xl bg-savannah-100" /> : programme.error ? <EmptyPublicState title="Programme feed temporarily unavailable" text="The public programme could not be loaded. Please revisit this page later." /> : programme.data?.length ? (
            <div className="grid gap-4 md:grid-cols-2">{programme.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-earth-600">{item.activity_category}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{item.title}</h3><p className="mt-2 text-sm text-charcoal-600">{item.description}</p>{item.venue_name && <p className="mt-3 text-xs text-charcoal-500">{item.venue_name}</p>}</article>)}</div>
          ) : <EmptyPublicState title="Published activities will appear here" text="The programme team is developing the schedule. Draft activities remain private until reviewed and approved for publication." />}
        </div>
        <div className="mt-14 flex flex-wrap gap-3"><Link to="/attend" className="rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300">Plan to attend <ArrowRight className="ml-2 inline h-4 w-4" /></Link><Link to="/partners" className="rounded-full border border-savannah-300 px-6 py-3 text-sm font-semibold text-savannah-900 hover:bg-savannah-50">Explore partnership</Link></div>
      </section>
    </div>
  );
}

const DESTINATIONS = [
  { name: 'Maasai Mara', region: 'South-west Kenya', type: 'Wildlife & migration', detail: 'The Kenyan chapter of the Serengeti–Mara ecosystem and the flagship wildlife story of this inaugural experience.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg', alt: 'Wildebeest moving through the Maasai Mara migration landscape' },
  { name: 'Amboseli', region: 'Kajiado County', type: 'Wildlife & landscapes', detail: 'Open plains, wetlands and iconic views towards Mount Kilimanjaro across the border.', image: 'https://images.unsplash.com/photo-1745526180300-443ef46e6a73?auto=format&fit=crop&w=1800&q=85', alt: 'African elephant in a natural savannah habitat' },
  { name: 'Tsavo', region: 'South-eastern Kenya', type: 'Wilderness', detail: 'A vast wilderness landscape connecting distinctive ecosystems, wildlife and volcanic terrain.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85', alt: 'Wide African wilderness landscape' },
  { name: 'Samburu', region: 'Northern Kenya', type: 'Wildlife & culture', detail: 'Arid-country landscapes, riverine habitats and distinctive northern Kenyan heritage.', image: 'https://images.unsplash.com/photo-1756475471671-48813cf5ea5b?auto=format&fit=crop&w=1800&q=85', alt: 'African savannah at sunrise' },
  { name: 'Lake Nakuru & the Rift Valley', region: 'Rift Valley', type: 'Lakes & escarpments', detail: 'A dramatic landscape of lakes, escarpments, wildlife habitats and highland scenery.', image: 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?auto=format&fit=crop&w=1800&q=85', alt: 'Wide East African plains' },
  { name: 'Mount Kenya', region: 'Central Kenya', type: 'Mountain adventure', detail: 'High-altitude landscapes, forest ecosystems and one of Africa’s great mountain environments.', image: 'https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1800&q=85', alt: 'Natural landscape in East Africa' },
  { name: 'Kenyan Coast', region: 'Indian Ocean', type: 'Coast & heritage', detail: 'Indian Ocean beaches, Swahili heritage, marine experiences and historic coastal towns.', image: 'https://images.unsplash.com/photo-1691161510065-298039a5b51b?auto=format&fit=crop&w=1800&q=85', alt: 'Palm-lined Indian Ocean coastline' },
  { name: 'Nairobi', region: 'Capital region', type: 'City & culture', detail: 'A dynamic capital with urban culture, enterprise, national institutions and a remarkable wildlife setting.', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=85', alt: 'Portrait celebrating African people and culture' },
];

export function DiscoverKenyaPage() {
  return (
    <div>
      <PageIntro eyebrow="Discover Kenya" title="Beyond the migration. A country waiting to be explored." lede="The Great Migration is the invitation. Kenya's extraordinary range of landscapes, wildlife, cities, heritage and coastal experiences makes the journey much bigger." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl rounded-xl border-l-4 border-[#a8751d] bg-[#f7f2e8] px-6 py-5 shadow-sm">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.18em] text-[#81550f]">A country of many worlds</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#182016] sm:text-4xl">Explore the breadth of <span className="text-[#81550f]">Kenya</span></h2>
          <p className="mt-3 text-base leading-relaxed text-[#45483e]">These are editorial destination highlights, not a directory of approved tour operators or a confirmation of event-organised excursions. Check current access, conservation rules and travel conditions before visiting.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((destination, index) => <article key={destination.name} className="group overflow-hidden rounded-2xl border border-savannah-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="relative h-40 overflow-hidden bg-savannah-900"><img src={destination.image} alt={destination.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/><span className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[.18em] text-white">Kenya · 0{index + 1}</span></div><div className="px-5 pb-6 pt-5"><p className="text-xs font-semibold uppercase tracking-[.18em] text-earth-600">{destination.type}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{destination.name}</h3><p className="mt-1 text-sm text-charcoal-500">{destination.region}</p><p className="mt-3 text-base leading-relaxed text-charcoal-600">{destination.detail}</p></div></article>)}
        </div>
        <div className="mt-12 rounded-2xl bg-savannah-950 p-8 text-sand-50 sm:p-10"><h2 className="font-serif text-2xl sm:text-3xl">A connected journey across Kenya</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand-100/75">Future releases will connect destination profiles to verified visitor information, approved operators, accommodation and transport. Listings will not appear as endorsed until verification and publication checks are complete.</p></div>
      </section>
    </div>
  );
}

export function CultureFoodPage() {
  const exhibitors = useQuery({
    queryKey: ['public-cultural-exhibitors'],
    queryFn: async () => {
      const { data, error } = await supabase.from('cultural_exhibitors').select('id,exhibitor_name,cultural_category,description,county_id').eq('verification_status', 'verified').limit(30);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const categories = [
    { icon: Users, title: 'People & heritage', body: 'Community stories, living heritage, languages, craft traditions and intergenerational knowledge.' },
    { icon: Music2, title: 'Music & performance', body: 'Traditional and contemporary music, dance, theatre, fashion and creative expression.' },
    { icon: Sprout, title: 'Food & origins', body: 'Regional cuisines, local ingredients, food producers, markets and the stories behind Kenyan dishes.' },
    { icon: Globe2, title: 'Contemporary creativity', body: 'Design, visual arts, film, photography, literature and the new voices shaping Kenya’s creative economy.' },
  ];
  return (
    <div>
      <PageIntro eyebrow="Culture & Food" title="The people are the heart of the experience." lede="Kenya is not one story or one tradition. This platform celebrates the country’s many communities, cultural expressions, regional cuisines and contemporary creativity with respect and context." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="A living celebration of culture" text="The event will create space for communities and creators to present their own work, tell their own stories and participate on fair, transparent terms." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <PillarCard key={category.title} {...category} />)}</div>
        <div className="mt-14"><SectionHeading eyebrow="Verified participants" title="Cultural exhibitors" text="Only exhibitors whose details have been reviewed and verified are listed here." />{exhibitors.isLoading ? <div className="h-28 animate-pulse rounded-xl bg-savannah-100" /> : exhibitors.error ? <EmptyPublicState title="Exhibitor directory unavailable" text="The public directory could not be loaded. Please try again later." /> : exhibitors.data?.length ? <div className="grid gap-4 md:grid-cols-2">{exhibitors.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-earth-600">{item.cultural_category}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{item.exhibitor_name}</h3><p className="mt-2 text-sm text-charcoal-600">{item.description}</p></article>)}</div> : <EmptyPublicState title="Exhibitor applications are being prepared" text="No cultural exhibitors have completed public verification yet. We will publish participants only after they have confirmed their details and participation." />}</div>
      </section>
    </div>
  );
}

export function BusinessOpportunitiesPage() {
  const organisations = useQuery({
    queryKey: ['public-verified-organisations'],
    queryFn: async () => {
      const { data, error } = await supabase.from('organisations').select('id,legal_name,trading_name,organisation_type,county_id,town,website,description').eq('verification_status', 'verified').eq('public_listing', true).limit(30);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const areas = [
    { icon: Sprout, title: 'Agriculture & food systems', body: 'Producers, cooperatives, processors, cold chains, logistics, market access and value addition.' },
    { icon: Building2, title: 'Industry & manufacturing', body: 'Local production, industrial capability, technology, infrastructure and export development.' },
    { icon: Globe2, title: 'Trade & investment', body: 'A platform for credible commercial conversations, partnerships and responsible investment.' },
    { icon: Leaf, title: 'Conservation economy', body: 'Nature-positive enterprise, community stewardship and sustainable tourism value chains.' },
  ];
  return (
    <div>
      <PageIntro eyebrow="Business & Opportunities" title="Show the world what Kenya can build." lede="The Great Kenya Experience connects the migration story to the people and enterprises building Kenya’s economy — from farms and food systems to manufacturing, technology, logistics, tourism and investment." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="Opportunity across the economy" text="This is an invitation to discover, connect and build. It is not a promise of investment returns, a government investment offer or an endorsement of any listed business." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{areas.map((area) => <PillarCard key={area.title} {...area} />)}</div>
        <div className="mt-14"><SectionHeading eyebrow="Verified organisations" title="Participating organisations" />{organisations.isLoading ? <div className="h-28 animate-pulse rounded-xl bg-savannah-100" /> : organisations.error ? <EmptyPublicState title="Directory unavailable" text="Verified organisation records could not be loaded." /> : organisations.data?.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{organisations.data.map((org) => <article key={org.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><ShieldCheck className="h-4 w-4" />Verified organisation</div><h3 className="mt-3 font-serif text-lg text-savannah-950">{org.trading_name || org.legal_name}</h3><p className="mt-1 text-xs uppercase tracking-wider text-earth-600">{org.organisation_type}</p><p className="mt-3 text-sm text-charcoal-600">{org.description}</p>{org.website && <a href={org.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-savannah-700 hover:text-gold-700">Organisation website <ArrowRight className="ml-1 h-3 w-3" /></a>}</article>)}</div> : <EmptyPublicState title="Verified directory is being built" text="Organisations are not listed publicly until their identity and details are verified. No participating business or investment partner is being represented as confirmed at this stage." />}</div>
      </section>
    </div>
  );
}

export function AttendPage() {
  const categories = useQuery({
    queryKey: ['active-visitor-categories'],
    queryFn: async () => {
      const { data, error } = await supabase.from('visitor_categories').select('id,code,name,description').eq('active', true).order('name');
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const registrationTypes = useQuery({
    queryKey: ['active-registration-types'],
    queryFn: async () => {
      const { data, error } = await supabase.from('registration_types').select('id,code,name,description,fee_amount,currency,capacity').eq('active', true).order('name');
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  return (
    <div>
      <PageIntro eyebrow="Attend · Inaugural 2027" title="Be part of the experience." lede="Whether you are joining from Kenya or travelling from another part of the world, this is where you will find participation information for AFRICA SPECTACLE — THE KENYA EXPERIENCE." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <StatusNote><strong>Proposed inaugural framework: 23–25 July 2027.</strong> The public experience is concentrated on Saturday, 24 July — THE GRAND SPECTACLE. Friday is an invitation-led inaugural gathering; Sunday is a light-touch legacy and departure day. Venue, safe capacity, permissions and final programme remain to be determined. A booking request is not a ticket, payment receipt or protected-area entry permit.</StatusNote>
        <div className="mt-6 rounded-2xl border border-gold-300 bg-gold-50 p-7"><p className="text-xs font-semibold uppercase tracking-[.2em] text-earth-700">Saturday · 24 July 2027</p><h2 className="mt-2 font-serif text-2xl text-savannah-950">Join THE GRAND SPECTACLE</h2><p className="mt-2 text-sm text-charcoal-700">One defining public day celebrating Kenya’s nature, people, cultures, food, creativity and enterprise. Friday’s inaugural gathering is invitation-led; Sunday is reserved for optional engagements and departures.</p><Link to="/book" className="mt-5 inline-flex rounded-full bg-savannah-950 px-6 py-3 text-sm font-semibold text-white hover:bg-savannah-800">Start booking request <ArrowRight className="ml-2 h-4 w-4"/></Link></div>
        <div className="mt-6 rounded-2xl bg-savannah-950 p-7 text-sand-50 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><h2 className="font-serif text-2xl">Choose how you want to participate.</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-sand-100/75">One gateway connects visitors, tourism partners, sponsors, media and institutions with the AFRICA SPECTACLE team.</p></div><Link to="/participate" className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-savannah-950 hover:bg-gold-300 sm:mt-0">Register interest <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-savannah-200 bg-white p-7"><Users className="h-7 w-7 text-savannah-700" /><h2 className="mt-4 font-serif text-2xl text-savannah-950">Who can participate?</h2><p className="mt-2 text-sm leading-relaxed text-charcoal-600">The Saturday public experience is being designed to include Kenyan families, schools, youth, communities, cultural creators, businesses, tourism partners, diaspora and international visitors.</p>{categories.isLoading ? <p className="mt-4 text-xs text-charcoal-500">Loading participation categories…</p> : categories.data?.length ? <ul className="mt-5 space-y-3">{categories.data.map((item) => <li key={item.id}><h3 className="font-semibold text-savannah-900">{item.name}</h3>{item.description && <p className="text-sm text-charcoal-600">{item.description}</p>}</li>)}</ul> : <p className="mt-4 text-sm text-charcoal-500">Participation categories will be published as the event framework is approved.</p>}</article>
          <article className="rounded-2xl border border-savannah-200 bg-white p-7"><ShieldCheck className="h-7 w-7 text-savannah-700" /><h2 className="mt-4 font-serif text-2xl text-savannah-950">Safe and responsible access</h2><p className="mt-2 text-sm leading-relaxed text-charcoal-600">An event registration or digital attendance pass does not grant permission to enter a national park, reserve or conservancy. Wildlife-area entry remains subject to the relevant authorities, separate permits, fees, rules and capacity controls.</p><p className="mt-4 text-sm leading-relaxed text-charcoal-600">The platform will distinguish event participation from protected-area access and any separately booked travel services.</p></article>
        </div>
        <div className="mt-12"><SectionHeading eyebrow="Registration options" title="Packages and fees" />{registrationTypes.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : registrationTypes.error ? <EmptyPublicState title="Registration information unavailable" text="We could not load current registration options." /> : registrationTypes.data?.length ? <div className="grid gap-4 md:grid-cols-2">{registrationTypes.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><h3 className="font-serif text-xl text-savannah-950">{item.name}</h3><p className="mt-2 text-sm text-charcoal-600">{item.description}</p><p className="mt-4 text-sm font-semibold text-savannah-800">{item.currency} {item.fee_amount}</p></article>)}</div> : <EmptyPublicState title="Packages will be announced after dates are approved" text="No registration package is currently active. Fees, capacity, payment methods and refund terms will be published together before registration opens." />}</div>
      </section>
    </div>
  );
}

export function TravelStayPage() {
  const accommodation = useQuery({
    queryKey: ['approved-accommodation'],
    queryFn: async () => {
      const { data, error } = await supabase.from('accommodation_listings').select('id,property_name,accommodation_type,town,capacity,indicative_price,currency').eq('listing_status', 'approved').limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const transport = useQuery({
    queryKey: ['approved-transport'],
    queryFn: async () => {
      const { data, error } = await supabase.from('transport_listings').select('id,transport_type,service_area,passenger_capacity,indicative_price,currency').eq('listing_status', 'approved').limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  return (
    <div>
      <PageIntro eyebrow="Travel & Stay" title="Make the journey part of the experience." lede="Travel information will connect visitors with accommodation, transport and tour services whose details have been checked before publication." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <StatusNote>Only approved listings are shown. The absence of a listing does not mean that a service does not exist; it means that no provider is currently approved for public display through this platform.</StatusNote>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div><SectionHeading eyebrow="Places to stay" title="Accommodation" text="Hotels, lodges, camps and other accommodation options will appear here after verification." />{accommodation.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : accommodation.error ? <EmptyPublicState title="Accommodation directory unavailable" text="Please revisit this section later." /> : accommodation.data?.length ? <div className="space-y-3">{accommodation.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><BedDouble className="h-4 w-4" />{item.accommodation_type}</div><h3 className="mt-2 font-serif text-lg text-savannah-950">{item.property_name}</h3><p className="mt-1 text-sm text-charcoal-600">{item.town || 'Kenya'}{item.capacity ? ` · Capacity ${item.capacity}` : ''}</p>{item.indicative_price != null && <p className="mt-2 text-xs text-charcoal-500">Indicative price: {item.currency} {item.indicative_price}</p>}</article>)}</div> : <EmptyPublicState title="Approved accommodation listings are being prepared" text="No accommodation providers currently meet the public approval requirements. Verified listings will be added as the directory is completed." />}</div>
          <div><SectionHeading eyebrow="Getting around" title="Transport & transfers" text="Transport services will be listed with their service areas, capacity and confirmed operating information." />{transport.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : transport.error ? <EmptyPublicState title="Transport directory unavailable" text="Please revisit this section later." /> : transport.data?.length ? <div className="space-y-3">{transport.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-5"><div className="flex items-center gap-2 text-xs text-savannah-700"><CarFront className="h-4 w-4" />{item.transport_type}</div><p className="mt-2 text-sm text-charcoal-700">{item.service_area || 'Service area to be confirmed'}{item.passenger_capacity ? ` · Capacity ${item.passenger_capacity}` : ''}</p>{item.indicative_price != null && <p className="mt-2 text-xs text-charcoal-500">Indicative price: {item.currency} {item.indicative_price}</p>}</article>)}</div> : <EmptyPublicState title="Approved transport listings are being prepared" text="Transport operators will appear only after verification and approval." />}</div>
        </div>
        <div className="mt-12 rounded-2xl bg-savannah-950 p-8 text-sand-50"><div className="flex items-start gap-4"><Plane className="mt-1 h-6 w-6 shrink-0 text-gold-300" /><div><h2 className="font-serif text-2xl">International visitor information</h2><p className="mt-3 text-sm leading-relaxed text-sand-100/75">Before travel, visitors should check current entry requirements, health guidance, insurance, local transport conditions and protected-area rules through the relevant official authorities and service providers.</p></div></div></div>
      </section>
    </div>
  );
}

export function MediaUpdatesPage() {
  const announcements = useQuery({
    queryKey: ['published-announcements'],
    queryFn: async () => {
      const { data, error } = await supabase.from('announcements').select('id,title,body,audience,publish_at').eq('publication_status', 'published').order('publish_at', { ascending: false }).limit(20);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const media = useQuery({
    queryKey: ['cleared-media-assets'],
    queryFn: async () => {
      const { data, error } = await supabase.from('media_assets').select('id,asset_type,title,description,storage_path').eq('publication_status', 'published').eq('rights_status', 'cleared').limit(24);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  return (
    <div>
      <PageIntro eyebrow="Media & Updates" title="The story of Kenya, told with evidence and imagination." lede="The media centre will bring together official announcements, campaign stories, press resources, photography and film — with clear publication status and usage rights." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2"><PillarCard icon={Newspaper} title="News & announcements" body="Official event information, programme releases, public notices and campaign updates." /><PillarCard icon={Camera} title="Photography & film" body="Approved media assets with captions, creator attribution, rights status and permitted usage." /></div>
        <section className="mt-12 rounded-2xl bg-savannah-950 p-7 text-sand-50 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-gold-300">Global broadcast concept</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl">One flagship story. Continuous coverage. A global audience.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sand-100/80">The adopted broadcast model combines a 30-minute global flagship programme with continuous live coverage and short-form storytelling across the three event days. Distribution will depend on production readiness, rights clearance, platform requirements and agreements with broadcasters and media partners.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['00–03', 'The Great Migration'],
              ['03–08', 'The Mara and shared ecosystem'],
              ['08–13', 'Kenya’s people and culture'],
              ['13–18', 'Food, agriculture and enterprise'],
              ['18–23', 'Destinations and landscapes'],
              ['23–27', 'African celebration'],
              ['27–30', 'The invitation to experience Africa'],
            ].map(([time, label]) => <div key={time} className="rounded-xl border border-white/15 bg-white/5 p-4"><p className="text-xs font-semibold tracking-wider text-gold-300">{time} MIN</p><p className="mt-2 text-sm text-sand-50">{label}</p></div>)}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-sand-100/60">No broadcaster, streaming partner, filming permit or distribution agreement is represented as confirmed at this stage.</p>
        </section>
        <div className="mt-14"><SectionHeading eyebrow="Official updates" title="Latest announcements" />{announcements.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : announcements.error ? <EmptyPublicState title="Announcements unavailable" text="The newsroom feed could not be loaded." /> : announcements.data?.length ? <div className="space-y-4">{announcements.data.map((item) => <article key={item.id} className="rounded-xl border border-savannah-200 bg-white p-6"><p className="text-xs uppercase tracking-wider text-earth-600">{item.audience}</p><h3 className="mt-2 font-serif text-xl text-savannah-950">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-charcoal-600">{item.body}</p>{item.publish_at && <p className="mt-4 text-xs text-charcoal-400">{new Date(item.publish_at).toLocaleDateString()}</p>}</article>)}</div> : <EmptyPublicState title="Official announcements will appear here" text="There are no public announcements at this time. Draft notices are not visible to visitors." />}</div>
        <div className="mt-14"><SectionHeading eyebrow="Cleared media" title="Campaign media library" />{media.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : media.error ? <EmptyPublicState title="Media library unavailable" text="The media library could not be loaded." /> : media.data?.length ? <div className="grid gap-4 md:grid-cols-3">{media.data.map((asset) => <article key={asset.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs uppercase tracking-wider text-earth-600">{asset.asset_type}</p><h3 className="mt-2 font-serif text-lg text-savannah-950">{asset.title || 'Campaign asset'}</h3><p className="mt-2 text-sm text-charcoal-600">{asset.description}</p></article>)}</div> : <EmptyPublicState title="Media library is being prepared" text="No media assets have been cleared for public release yet. Images and video will be published only when their ownership, licences and usage permissions have been documented." />}</div>
      </section>
    </div>
  );
}

export function PartnersPage() {
  const organisations = useQuery({
    queryKey: ['verified-partner-organisations'],
    queryFn: async () => {
      const { data, error } = await supabase.from('organisations').select('id,legal_name,trading_name,organisation_type,website,description').eq('verification_status', 'verified').eq('public_listing', true).limit(40);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const opportunities = [
    { icon: HeartHandshake, title: 'Institutional & public-interest partners', body: 'Collaboration on responsible tourism, conservation, community participation and national visibility.' },
    { icon: Building2, title: 'Corporate & commercial partners', body: 'Sponsorship, business showcases, hospitality, travel, technology and service partnerships.' },
    { icon: Sprout, title: 'County & community partners', body: 'Local participation, cultural representation, enterprise development and place-based experiences.' },
    { icon: Camera, title: 'Media & creative partners', body: 'Broadcast, storytelling, production, photography, journalism and creative collaboration.' },
  ];
  const prospects = [{"category":"Destination marketing","name":"Magical Kenya","description":"Kenya's official destination brand and tourism discovery platform.","url":"https://magicalkenya.com/"},{"category":"Aviation","name":"Kenya Airways","description":"National airline and potential international visitor connectivity stakeholder.","url":"https://www.kenya-airways.com/"},{"category":"Wildlife & protected areas","name":"Kenya Wildlife Service","description":"Wildlife conservation and protected-area authority; any engagement would require formal coordination.","url":"https://www.kws.go.ke/"},{"category":"Tourism regulation","name":"Tourism Regulatory Authority","description":"Tourism sector standards, licensing and regulatory context.","url":"https://www.tra.go.ke/"},{"category":"Hospitality","name":"Serena Hotels","description":"Regional hospitality group with hotels and safari lodges.","url":"https://www.serenahotels.com/"},{"category":"Payments & connectivity","name":"Safaricom / M-PESA","description":"Kenyan connectivity and mobile-money ecosystem; separate commercial discussions would be required.","url":"https://www.safaricom.co.ke/"},{"category":"Conservation","name":"African Wildlife Foundation","description":"Africa-focused conservation organisation and potential knowledge partner.","url":"https://www.awf.org/"},{"category":"Global tourism","name":"UN Tourism","description":"United Nations specialised agency for responsible, sustainable and accessible tourism.","url":"https://www.unwto.org/"},{"category":"Tour operators","name":"Kenya Association of Tour Operators","description":"Industry association representing tour operators in Kenya.","url":"https://katokenya.org/"},{"category":"Accommodation industry","name":"Kenya Association of Hotelkeepers & Caterers","description":"Hospitality industry association and sector stakeholder.","url":"https://www.kahc.co.ke/"}];
  return (
    <div>
      <PageIntro eyebrow="Partners & Sponsors" title="Build a remarkable experience together." lede="AFRICA SPECTACLE is designed as an independent platform for collaboration across conservation, tourism, culture, enterprise, communities, media and investment." />
      <section className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading title="Partnership pathways" text="Partnership conversations will be governed by clear scopes, written agreements, due diligence and transparent recognition. No organisation is presented as a sponsor or official partner until an agreement is confirmed and approved for publication." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{opportunities.map((item) => <PillarCard key={item.title} {...item} />)}</div>
        <div className="mt-14">
          <SectionHeading eyebrow="Prospective ecosystem organisations" title="Organisations we would welcome in the AFRICA SPECTACLE ecosystem" text="These ten organisations are research candidates selected to test the partner showcase across tourism, aviation, conservation, hospitality, payments and industry. They are not confirmed partners, sponsors, endorsers or affiliates." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {prospects.map((org) => <article key={org.name} className="group rounded-xl border border-savannah-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between gap-3"><span className="text-[9px] font-extrabold uppercase tracking-[.15em] text-earth-700">{org.category}</span><span className="rounded-full border border-[#c7a35a] px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-[#826021]">Prospective</span></div>
              <p className="mt-4 text-2xl font-serif text-savannah-950">{org.name}</p>
              <p className="mt-3 min-h-[58px] text-sm leading-relaxed text-charcoal-600">{org.description}</p>
              <a href={org.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-gold-400 pb-1 text-xs font-bold text-savannah-800 hover:text-earth-700">Official website <ArrowRight className="h-3 w-3"/></a>
              <p className="mt-4 text-[9px] leading-relaxed text-charcoal-400">Independent research candidate · No affiliation implied</p>
            </article>)}
          </div>
        </div>
        <div className="mt-14">
          <SectionHeading eyebrow="Verified directory" title="Confirmed participating organisations" text="This live directory is separate from the prospective research showcase above. Only organisations that complete verification and confirm participation appear here." />
          {organisations.isLoading ? <div className="h-24 animate-pulse rounded-xl bg-savannah-100" /> : organisations.error ? <EmptyPublicState title="Partner directory unavailable" text="The public organisation directory could not be loaded." /> : organisations.data?.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{organisations.data.map((org) => <article key={org.id} className="rounded-xl border border-savannah-200 bg-white p-5"><p className="text-xs text-savannah-700">Verified organisation · {org.organisation_type}</p><h3 className="mt-2 font-serif text-lg text-savannah-950">{org.trading_name || org.legal_name}</h3><p className="mt-2 text-sm text-charcoal-600">{org.description}</p>{org.website && <a href={org.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-savannah-700">Visit website <ArrowRight className="ml-1 h-3 w-3" /></a>}</article>)}</div> : <EmptyPublicState title="No partners have been confirmed for public display" text="This directory will show organisations only after verification and confirmation of their participation. No sponsor logos or endorsements are implied." />}
        </div>
        <div className="mt-14 rounded-2xl bg-savannah-950 p-8 text-sand-50 sm:p-10"><div className="flex items-start gap-4"><Handshake className="mt-1 h-7 w-7 shrink-0 text-gold-300" /><div><h2 className="font-serif text-2xl">Partner with the experience</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand-100/75">A structured partnership and sponsorship prospectus, eligibility process and contact channel will be published after governance and commercial terms are approved.</p><Link to="/participate" className="mt-5 inline-flex items-center gap-2 border-b border-gold-300 pb-1 text-xs font-bold uppercase tracking-wider text-gold-200">Submit a partnership enquiry <ArrowRight className="h-3 w-3"/></Link></div></div></div>
      </section>
    </div>
  );
}
