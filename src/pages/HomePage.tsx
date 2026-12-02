import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Landmark,
  Leaf,
  Mail,
  Map,
  Newspaper,
  PawPrint,
  Shield,
  Users,
} from 'lucide-react';
import { SavannahHero } from '../components/common/SavannahHero';

interface HomeSection {
  icon: typeof Compass;
  eyebrow: string;
  title: string;
  body: string;
  to: string;
  linkLabel: string;
}

const SECTIONS: HomeSection[] = [
  {
    icon: Compass,
    eyebrow: 'The Story',
    title: 'The story of the Great Migration',
    body: 'The annual movement of over a million wildebeest, joined by hundreds of thousands of zebras and gazelles, is one of the last great overland migrations on Earth.',
    to: '/explore',
    linkLabel: 'Begin the journey',
  },
  {
    icon: Leaf,
    eyebrow: 'The Cycle',
    title: 'The annual ecological cycle',
    body: 'Calving in the southern plains, treks north, dramatic river crossings, and the return south — a cycle governed entirely by rainfall and grazing.',
    to: '/intelligence/cycle',
    linkLabel: 'Follow the seasons',
  },
  {
    icon: Map,
    eyebrow: 'Exploration',
    title: 'Interactive migration exploration',
    body: 'Trace the ecosystem across Kenya and Tanzania, with layered geography that clearly distinguishes established science from indicative seasonal patterns.',
    to: '/explore',
    linkLabel: 'Open the explorer',
  },
  {
    icon: PawPrint,
    eyebrow: 'Wildlife',
    title: 'The wildlife species involved',
    body: 'Wildebeest lead the movement, but the migration is a shared journey of zebras, gazelles, predators and scavengers — each with a role in the system.',
    to: '/intelligence/species',
    linkLabel: 'Meet the species',
  },
  {
    icon: Landmark,
    eyebrow: 'The Ecosystem',
    title: 'The Serengeti–Mara ecosystem',
    body: 'One connected landscape spanning two countries: short-grass plains, woodlands, river crossings and the Maasai Mara reserves at its northern reach.',
    to: '/ecosystem',
    linkLabel: 'Understand the landscape',
  },
  {
    icon: Shield,
    eyebrow: 'Conservation',
    title: 'Why conservation matters',
    body: 'Fences, habitat loss, changing rains and pressure on corridors all threaten the migration. Protecting it means protecting an entire ecological engine.',
    to: '/conservation',
    linkLabel: 'Learn what is at stake',
  },
  {
    icon: Compass,
    eyebrow: 'Experiences',
    title: 'Discover responsible experiences',
    body: 'Well-managed wildlife viewing, community-led tourism and educational visits that support conservation rather than consume it.',
    to: '/experiences',
    linkLabel: 'Plan responsibly',
  },
  {
    icon: Users,
    eyebrow: 'Communities',
    title: 'Communities and cultural heritage',
    body: 'The migration moves through lands shaped by pastoral cultures over centuries. Their knowledge and livelihoods are part of the story.',
    to: '/communities',
    linkLabel: 'Honour the heritage',
  },
  {
    icon: BookOpen,
    eyebrow: 'Intelligence',
    title: 'Migration intelligence and research',
    body: 'Population estimates, threat assessments, scientific evidence and published bulletins — always sourced, dated and labelled honestly.',
    to: '/intelligence',
    linkLabel: 'Enter the centre',
  },
  {
    icon: BookOpen,
    eyebrow: 'Education',
    title: 'Education and global learning',
    body: 'Explainers, learning modules and research references for students, teachers, guides and the simply curious, anywhere in the world.',
    to: '/learn',
    linkLabel: 'Start learning',
  },
  {
    icon: Newspaper,
    eyebrow: 'Media',
    title: 'International stories and media',
    body: 'Photography, documentary material, research stories and campaign updates from across the ecosystem and its communities.',
    to: '/stories',
    linkLabel: 'Read the stories',
  },
  {
    icon: Mail,
    eyebrow: 'Participate',
    title: 'Participate in the campaign',
    body: 'Report wildlife observations, contribute expertise, teach, research, volunteer or partner — the campaign is built by many hands.',
    to: '/participate',
    linkLabel: 'Get involved',
  },
  {
    icon: Compass,
    eyebrow: '2027',
    title: 'The 2027 inaugural campaign vision',
    body: 'A national and international moment to celebrate, understand and protect the migration — under development, with clearly labelled planning information.',
    to: '/about',
    linkLabel: 'See the vision',
  },
];

export function HomePage() {
  return (
    <div>
      <SavannahHero />

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-earth-600 mb-3">
            One journey, many dimensions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-savannah-900 text-balance">
            The migration is the hero. Everything else supports the story.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group flex flex-col rounded-2xl border border-savannah-200/70 bg-white p-7 shadow-sm hover:shadow-lg hover:border-savannah-300 transition-all"
            >
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-savannah-50 border border-savannah-200 text-savannah-700 group-hover:bg-gold-100 group-hover:border-gold-300 group-hover:text-gold-700 transition-colors">
                <s.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <p className="text-[11px] uppercase tracking-[0.2em] text-earth-600 mb-2">
                {s.eyebrow}
              </p>
              <h3 className="font-serif text-xl text-savannah-900 mb-2.5">{s.title}</h3>
              <p className="text-sm text-charcoal-600 leading-relaxed flex-1">{s.body}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-savannah-700 group-hover:text-gold-700 group-hover:gap-2.5 transition-all">
                {s.linkLabel}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-savannah-900">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-4">
            The governing principle
          </p>
          <blockquote className="font-serif text-2xl sm:text-3xl text-sand-50 leading-snug max-w-4xl mx-auto text-balance">
            The intelligence explains it. The ecosystem sustains it. Conservation protects it.
            Communities give it human meaning. Tourism connects people to it. The global campaign
            brings its story to the world.
          </blockquote>
        </div>
      </section>
    </div>
  );
}
