import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Camera } from 'lucide-react';

const STORIES = [
  {
    category: 'The Great Migration · Kenya–Tanzania',
    title: 'The river becomes a passage',
    description: 'Wildebeest surge through the Mara River, revealing the scale, risk and extraordinary rhythm of the shared Serengeti–Mara migration.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Maasai_Mara_Wildebeest_Migrations.jpg',
    alt: 'Wildebeest crossing the Mara River in a dense moving herd',
    credit: 'Kidoleeee · Wikimedia Commons · CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Maasai_Mara_Wildebeest_Migrations.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    shape: 'md:col-span-2 md:row-span-2',
  },
  {
    category: 'Women · Heritage and creativity',
    title: 'The beauty of cultural expression',
    description: 'A portrait from Nigeria, included as one individual expression among the many identities and stories of African women.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/African_woman_portrait.jpg',
    alt: 'Portrait of an African woman, part of the Africa Creates photo theme',
    credit: 'Danotech · Wikimedia Commons · CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:African_woman_portrait.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    shape: '',
  },
  {
    category: 'Nature · Southern Africa',
    title: 'The thunder of Victoria Falls',
    description: 'A vast curtain of water and rising mist at one of the continent’s defining natural landmarks.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Victoria_Falls_Image.jpg',
    alt: 'Wide view of Victoria Falls with water cascading over the cliff into mist',
    credit: 'Ludovico Mazzocchi · Wikimedia Commons · CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Victoria_Falls_Image.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    shape: '',
  },
  {
    category: 'Wildlife · Maasai Mara, Kenya',
    title: 'Guardians of the living wild',
    description: 'The elephant and its habitat remind us that extraordinary encounters depend on the protection of living ecosystems.',
    image: 'https://images.unsplash.com/photo-1745526180300-443ef46e6a73?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1800',
    alt: 'Elephant standing in a natural African landscape',
    credit: 'Craig Stevenson · Unsplash',
    source: 'https://unsplash.com/license',
    license: 'https://unsplash.com/license',
    shape: '',
  },
  {
    category: 'First light · Maasai Mara, Kenya',
    title: 'A continent waking in gold',
    description: 'The quiet drama of an African sunrise: open horizons, acacia silhouettes and a new day.',
    image: 'https://images.unsplash.com/photo-1756475471671-48813cf5ea5b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1800',
    alt: 'Acacia tree silhouetted against an orange African sunrise',
    credit: 'Catherine Merlin · Unsplash',
    source: 'https://unsplash.com/license',
    license: 'https://unsplash.com/license',
    shape: '',
  },
  {
    category: 'People · East Africa',
    title: 'Heritage carried forward',
    description: 'A African women's portrait representing one community and one story—not the whole of Africa or all women.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=85',
    alt: 'Maasai woman wearing colourful traditional beadwork',
    credit: 'Leonid Antsiferov · Unsplash',
    source: 'https://unsplash.com/license',
    license: 'https://unsplash.com/license',
    shape: '',
  },
  {
    category: 'Coast · Diani, Kenya',
    title: 'Where the land meets the ocean',
    description: 'The Indian Ocean coastline adds another dimension to Kenya’s natural and visitor experiences.',
    image: 'https://images.unsplash.com/photo-1691161510065-298039a5b51b?auto=format&fit=crop&w=1800&q=85',
    alt: 'Palm-lined beach at sunset on the Kenyan coast',
    credit: 'Flo P · Unsplash',
    source: 'https://unsplash.com/license',
    license: 'https://unsplash.com/license',
    shape: '',
  },
];

export function VisualStoriesPage() {
  return (
    <main className="min-h-screen bg-[#0b100c] text-[#f8f0dc]">
      <section className="relative overflow-hidden border-b border-gold-300/20 px-5 py-16 sm:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-20 top-0 w-[min(45vw,520px)] opacity-[.08]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
        <div className="relative mx-auto max-w-[1320px]">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-gold-200"><ArrowLeft className="h-4 w-4"/> Home</Link>
          <p className="mt-12 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.28em] text-gold-200"><Camera className="h-4 w-4"/> Africa in pictures</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">A continent alive<br/><span className="spectacle-gold-text">with wonder.</span></h1>
          <p className="mt-7 max-w-3xl font-serif text-xl leading-relaxed text-white/75 sm:text-2xl">Every image is an invitation: to look closer, feel more deeply and discover the extraordinary diversity of Africa.</p>
          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-white/45">A growing editorial collection. Images are credited to their creators and linked to source and licence information. Some are illustrative and are not official AFRICA SPECTACLE event coverage.</p>
        </div>
      </section>
      <section className="px-5 py-12 sm:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-5 md:grid-cols-2">
          {STORIES.map((story, index) => (
            <article key={story.title} className={`group overflow-hidden border border-white/10 bg-[#151d15] ${story.shape}`}>
              <div className={`relative overflow-hidden ${story.shape ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[16/10]'}`}>
                <img src={story.image} alt={story.alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/>
                <span className="absolute bottom-4 left-5 text-[9px] font-extrabold uppercase tracking-[.2em] text-[#f3d88e]">{story.category}</span>
              </div>
              <div className="p-6 sm:p-7">
                <h2 className="font-serif text-3xl leading-tight">{story.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{story.description}</p>
                <p className="mt-5 text-[10px] text-white/45">{story.credit}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[.12em] text-gold-200">
                  <a href={story.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">Image source <ArrowUpRight className="h-3 w-3"/></a>
                  <a href={story.license} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">Licence details <ArrowUpRight className="h-3 w-3"/></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-gold-300/20 bg-[#141a13] px-5 py-14 sm:px-10">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-gold-200">A living collection</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">The most powerful images should come from the people who know these places best.</h2>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/65">We will continue building this collection with African photographers, filmmakers, cultural practitioners, conservation organisations and destination communities. Before campaign advertising or commercial promotion, we will verify image rights, model and property releases, location permissions and any required community consent.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-3 border-b border-gold-300 pb-2 text-xs font-extrabold uppercase tracking-[.16em] text-gold-100">Contribute photography or film <ArrowUpRight className="h-4 w-4"/></Link>
        </div>
      </section>
    </main>
  );
}
