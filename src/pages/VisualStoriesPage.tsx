import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight, Camera, Film, PlayCircle } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { SHARED_VISUAL_STORIES } from '../data/visual-stories';

type MediaAsset = { id: string; asset_type: string | null; title: string | null; description: string | null; storage_path: string | null };
const STORIES = [SHARED_VISUAL_STORIES.maraRiver, SHARED_VISUAL_STORIES.victoriaFalls, SHARED_VISUAL_STORIES.elephant, SHARED_VISUAL_STORIES.sunrise, SHARED_VISUAL_STORIES.dianiCoast];
const isVideo = (item: MediaAsset) => /video|film|motion/i.test(item.asset_type || '') || /\.(mp4|webm|mov)$/i.test(item.storage_path || '');
const mediaUrl = (path: string) => supabase.storage.from('gkme-public-media').getPublicUrl(path).data.publicUrl;

export function VisualStoriesPage() {
  const [filter, setFilter] = useState<'all' | 'video' | 'image'>('all');
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const media = useQuery({
    queryKey: ['watch-cleared-public-media'],
    queryFn: async () => {
      const { data, error } = await supabase.from('media_assets').select('id,asset_type,title,description,storage_path').eq('publication_status', 'published').eq('rights_status', 'cleared').limit(60);
      if (error) throw error;
      return (data ?? []) as MediaAsset[];
    },
    staleTime: 5 * 60 * 1000,
  });
  const assets = useMemo(() => media.data ?? [], [media.data]);
  const filtered = useMemo(() => assets.filter(item => filter === 'all' || (filter === 'video' ? isVideo(item) : !isVideo(item))), [assets, filter]);
  const featured = selected ?? assets.find(isVideo) ?? null;

  return <main className="min-h-screen bg-[#0b100c] text-[#f8f0dc]">
    <section className="relative overflow-hidden border-b border-gold-300/20 px-5 py-16 sm:px-10 lg:py-24">
      <div className="pointer-events-none absolute -right-20 top-0 w-[min(45vw,520px)] opacity-[.08]"><img src="/africa-spectacle-golden-emblem.svg" alt="" aria-hidden="true" /></div>
      <div className="relative mx-auto max-w-[1320px]">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-gold-200"><ArrowLeft className="h-4 w-4"/> Home</Link>
        <p className="mt-12 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.28em] text-gold-200"><Camera className="h-4 w-4"/> Films · Presentations · Visual stories</p>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">Watch Africa.</h1>
        <p className="mt-7 max-w-3xl font-serif text-xl leading-relaxed text-white/75 sm:text-2xl">A screen for the stories, films and presentations of AFRICA SPECTACLE.</p>
        <p className="mt-5 max-w-2xl text-xs leading-relaxed text-white/45">Only media approved for public release and cleared for its intended use appears in the player and library. No live broadcast is implied.</p>
      </div>
    </section>
    <section className="px-5 py-12 sm:px-10 lg:py-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-8 lg:grid-cols-[1.45fr_.55fr]">
          <div className="overflow-hidden border border-white/10 bg-[#151d15]">
            <div className="border-b border-white/10 px-5 py-4"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">Featured screen</p></div>
            {featured?.storage_path && isVideo(featured) ? <video key={featured.id} controls preload="metadata" className="aspect-video w-full bg-black"><source src={mediaUrl(featured.storage_path)} />Your browser does not support video playback.</video> : featured?.storage_path ? <img src={mediaUrl(featured.storage_path)} alt={featured.title || 'Selected media'} className="aspect-video w-full bg-black object-contain"/> : <div className="flex aspect-video flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_50%,rgba(31,111,120,.5),rgba(15,47,42,.95)_65%)] px-6 text-center"><Film className="h-10 w-10 text-[#e5c579]"/><h2 className="mt-4 font-serif text-2xl">The screen is being prepared.</h2><p className="mt-2 max-w-lg text-sm text-white/65">{media.isLoading ? 'Checking the cleared media library…' : 'Films and presentations will appear here when approved for public release.'}</p></div>}
            {featured && <div className="p-5"><h2 className="font-serif text-2xl">{featured.title || 'AFRICA SPECTACLE media'}</h2><p className="mt-2 text-sm text-white/65">{featured.description}</p></div>}
          </div>
          <aside className="border border-white/10 bg-[#131a13] p-6"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">The Watch collection</p><h2 className="mt-3 font-serif text-2xl">A growing African screen.</h2><p className="mt-3 text-sm leading-relaxed text-white/65">Explore cleared films and images across the continent. Rights, credits and publication status are checked before assets appear here.</p><Link to="/media" className="mt-8 inline-flex items-center gap-2 border-b border-[#e5c579]/60 pb-2 text-xs font-bold uppercase tracking-wider text-[#f0d58f]">Media centre <ArrowUpRight className="h-4 w-4"/></Link></aside>
        </div>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-5"><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e5c579]">Cleared media library</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Browse the collection.</h2></div><div className="flex gap-2" aria-label="Filter media">{([{value:'all',label:'All media'},{value:'video',label:'Films & video'},{value:'image',label:'Photography'}] as const).map(item => <button key={item.value} type="button" onClick={() => setFilter(item.value)} aria-pressed={filter === item.value} className={filter === item.value ? 'border border-[#e5c579] bg-[#e5c579] px-4 py-2.5 text-xs font-bold text-[#172016]' : 'border border-white/20 px-4 py-2.5 text-xs font-bold text-white/75'}>{item.label}</button>)}</div></div>
        {media.isError && <p role="alert" className="mt-6 border border-white/15 p-5 text-sm text-white/65">The approved media library is temporarily unavailable.</p>}
        {!media.isLoading && !media.isError && filtered.length > 0 && <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item => <article key={item.id} className="overflow-hidden border border-white/10 bg-[#151d15]"><button type="button" onClick={() => setSelected(item)} className="block w-full text-left" aria-label={'Show ' + (item.title || 'media') + ' in featured screen'}>{item.storage_path && (isVideo(item) ? <div className="flex aspect-video items-center justify-center bg-[radial-gradient(circle_at_50%_50%,rgba(31,111,120,.5),rgba(15,47,42,.95)_65%)]"><PlayCircle className="h-12 w-12 text-[#e5c579]"/></div> : <img src={mediaUrl(item.storage_path)} alt={item.title || 'Approved AFRICA SPECTACLE media'} loading="lazy" className="aspect-video w-full object-cover"/>)}</button><div className="p-5"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#e5c579]">{item.asset_type || 'Media'}</p><h3 className="mt-2 font-serif text-xl">{item.title || 'AFRICA SPECTACLE media'}</h3>{item.description && <p className="mt-2 text-sm text-white/60">{item.description}</p>}</div></article>)}</div>}
        {!media.isLoading && !media.isError && filtered.length === 0 && <div className="mt-7 border border-white/10 bg-[#151d15] p-8 text-center"><p className="font-serif text-xl">{assets.length ? 'No media in this category yet.' : 'The cleared media library is being prepared.'}</p><p className="mt-2 text-sm text-white/55">Only published assets with cleared rights will appear here.</p></div>}
      </div>
    </section>
    <section className="border-t border-gold-300/20 bg-[#141a13] px-5 py-14 sm:px-10"><div className="mx-auto max-w-[1320px]"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-gold-200">Illustrative photography</p><h2 className="mt-4 max-w-3xl font-serif text-3xl sm:text-4xl">Africa in pictures.</h2><p className="mt-5 max-w-3xl text-sm text-white/65">Credited editorial images are references, not official event coverage or proof of live activity.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{STORIES.map(story => <article key={story.title} className="overflow-hidden border border-white/10 bg-[#151d15]"><div className="aspect-[16/10] overflow-hidden"><img src={story.image} alt={story.alt} loading="lazy" className="h-full w-full object-cover"/></div><div className="p-5"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#e5c579]">{story.category}</p><h3 className="mt-2 font-serif text-2xl">{story.title}</h3><p className="mt-2 text-sm text-white/65">{story.description}</p><p className="mt-4 text-[10px] text-white/45">{story.credit}</p><a href={story.source} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-200">Image source <ArrowUpRight className="h-3 w-3"/></a></div></article>)}</div></div></section>
  </main>;
}
