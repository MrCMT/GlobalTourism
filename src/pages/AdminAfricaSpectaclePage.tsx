import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, CheckCircle2, Clapperboard, Flag, Layers3, Plus, RefreshCw, ShieldCheck } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useAuth } from '../hooks/useAuth';

type HostCycle = { id: string; cycle_year: number; edition_number: number; country_code: string; country_name: string; proposed_month: number; status: string; is_public: boolean };
type Collection = { id: string; host_cycle_id: string | null; slug: string; country_code: string; country_name: string; title: string; introduction: string; status: string; is_published: boolean };
type Episode = { id: string; collection_id: string; slug: string; content_type: string; title: string; summary: string; description: string | null; video_url: string | null; thumbnail_url: string | null; duration_seconds: number | null; source_name: string | null; source_url: string | null; rights_note: string | null; status: string; is_featured: boolean; published_at: string | null };

const MONTHS = [{value:1,label:'January'},{value:2,label:'February'},{value:3,label:'March'},{value:4,label:'April'},{value:5,label:'May'},{value:6,label:'June'},{value:7,label:'July'},{value:8,label:'August'},{value:9,label:'September'},{value:10,label:'October'},{value:11,label:'November'},{value:12,label:'December'}];
const ROLES = ['super_admin','platform_steward'];
const CONTENT_TYPES = [
  ['15_minute_spotlight','15-Minute Global Spotlight'],
  ['documentary_deep_dive','Documentary deep-dive'],
  ['regional_exploration','Regional exploration'],
  ['people_and_civilisations','People & civilisations'],
  ['living_planet','The living planet'],
  ['culture_and_heritage','Culture & heritage'],
  ['innovation_and_enterprise','Innovation & enterprise'],
  ['destination_journey','Destination journey'],
  ['legacy_story','Legacy story'],
] as const;

export function AdminAfricaSpectaclePage() {
  const { user, loading } = useAuth();
  const client = useQueryClient();
  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [hostForm, setHostForm] = useState({ cycle_year:'2028', edition_number:'1', country_code:'', country_name:'', proposed_month:'7', status:'proposed', summary:'', hero_image_url:'', hero_image_alt:'', image_source:'', image_rights_note:'' });
  const [collectionForm, setCollectionForm] = useState({ host_cycle_id:'', slug:'', country_code:'', country_name:'', title:'', introduction:'', hero_image_url:'', hero_image_alt:'' });
  const [episodeForm, setEpisodeForm] = useState({ collection_id:'', slug:'', content_type:'15_minute_spotlight', title:'', summary:'', description:'', video_url:'', thumbnail_url:'', duration_seconds:'900', source_name:'', source_url:'', rights_note:'' });

  const roles = useQuery({
    queryKey:['current-user-roles',user?.id],
    enabled:Boolean(user),
    queryFn:async()=>{const {data,error}=await supabase.from('user_roles').select('role').eq('user_id',user!.id);if(error)throw error;return (data??[]).map(row=>String(row.role));},
  });
  const authorised=Boolean(roles.data?.some(role=>ROLES.includes(role)));

  const hosts = useQuery({
    queryKey:['admin-africa-spectacle-hosts'],
    enabled:authorised,
    queryFn:async()=>{const {data,error}=await supabase.from('africa_spectacle_host_cycles').select('id,cycle_year,edition_number,country_code,country_name,proposed_month,status,is_public').order('cycle_year').order('edition_number');if(error)throw error;return (data??[]) as HostCycle[];},
  });
  const collections = useQuery({
    queryKey:['admin-africa-spectacle-collections'],
    enabled:authorised,
    queryFn:async()=>{const {data,error}=await supabase.from('country_story_collections').select('id,host_cycle_id,slug,country_code,country_name,title,introduction,status,is_published').order('display_order');if(error)throw error;return (data??[]) as Collection[];},
  });
  const episodes = useQuery({
    queryKey:['admin-africa-spectacle-episodes'],
    enabled:authorised,
    queryFn:async()=>{const {data,error}=await supabase.from('country_story_episodes').select('id,collection_id,slug,content_type,title,summary,description,video_url,thumbnail_url,duration_seconds,source_name,source_url,rights_note,status,is_featured,published_at').order('created_at',{ascending:false}).limit(200);if(error)throw error;return (data??[]) as Episode[];},
  });

  const refresh = async () => { await Promise.all([hosts.refetch(),collections.refetch(),episodes.refetch()]); };
  const createHost = useMutation({
    mutationFn:async()=>{const payload={cycle_year:Number(hostForm.cycle_year),edition_number:Number(hostForm.edition_number),country_code:hostForm.country_code.trim().toUpperCase(),country_name:hostForm.country_name.trim(),proposed_month:Number(hostForm.proposed_month),status:hostForm.status,summary:hostForm.summary.trim(),hero_image_url:hostForm.hero_image_url.trim()||null,hero_image_alt:hostForm.hero_image_alt.trim()||null,image_source:hostForm.image_source.trim()||null,image_rights_note:hostForm.image_rights_note.trim()||null,is_public:true};const {error}=await supabase.from('africa_spectacle_host_cycles').insert(payload);if(error)throw error;},
    onSuccess:async()=>{setNotice('Host-nation record created.');setErrorMessage('');setHostForm({cycle_year:'2028',edition_number:'1',country_code:'',country_name:'',proposed_month:'7',status:'proposed',summary:'',hero_image_url:'',hero_image_alt:'',image_source:'',image_rights_note:''});await client.invalidateQueries({queryKey:['admin-africa-spectacle-hosts']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not create host-nation record.'),
  });
  const updateHost = useMutation({
    mutationFn:async({host,status,is_public}:{host:HostCycle;status:string;is_public:boolean})=>{const {error}=await supabase.from('africa_spectacle_host_cycles').update({status,is_public,updated_at:new Date().toISOString()}).eq('id',host.id);if(error)throw error;},
    onSuccess:async()=>{setNotice('Host-nation status and visibility updated.');setErrorMessage('');await client.invalidateQueries({queryKey:['admin-africa-spectacle-hosts']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not update host-nation record.'),
  });
  const createCollection = useMutation({
    mutationFn:async()=>{const host=hosts.data?.find(x=>x.id===collectionForm.host_cycle_id);const payload={host_cycle_id:collectionForm.host_cycle_id||null,slug:collectionForm.slug.trim().toLowerCase(),country_code:collectionForm.country_code.trim().toUpperCase(),country_name:collectionForm.country_name.trim(),title:collectionForm.title.trim(),introduction:collectionForm.introduction.trim(),hero_image_url:collectionForm.hero_image_url.trim()||null,hero_image_alt:collectionForm.hero_image_alt.trim()||null,status:'planned',is_published:false};if(host&&(host.country_code!==payload.country_code||host.country_name!==payload.country_name))throw new Error('The country code and name must match the selected host nation.');const {error}=await supabase.from('country_story_collections').insert(payload);if(error)throw error;},
    onSuccess:async()=>{setNotice('Country story collection created as an unpublished draft.');setErrorMessage('');setCollectionForm({host_cycle_id:'',slug:'',country_code:'',country_name:'',title:'',introduction:'',hero_image_url:'',hero_image_alt:''});await client.invalidateQueries({queryKey:['admin-africa-spectacle-collections']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not create the country collection.'),
  });
  const createEpisode = useMutation({
    mutationFn:async()=>{if(episodeForm.content_type==='15_minute_spotlight'&&Number(episodeForm.duration_seconds)!==900)throw new Error('A 15-Minute Global Spotlight must be exactly 900 seconds.');const {error}=await supabase.from('country_story_episodes').insert({collection_id:episodeForm.collection_id,slug:episodeForm.slug.trim().toLowerCase(),content_type:episodeForm.content_type,title:episodeForm.title.trim(),summary:episodeForm.summary.trim(),description:episodeForm.description.trim()||null,video_url:episodeForm.video_url.trim()||null,thumbnail_url:episodeForm.thumbnail_url.trim()||null,duration_seconds:episodeForm.duration_seconds?Number(episodeForm.duration_seconds):null,source_name:episodeForm.source_name.trim()||null,source_url:episodeForm.source_url.trim()||null,rights_note:episodeForm.rights_note.trim()||null,status:'draft'});if(error)throw error;},
    onSuccess:async()=>{setNotice('Episode created in draft. It is not public until it passes editorial review and is published.');setErrorMessage('');setEpisodeForm({collection_id:episodeForm.collection_id,slug:'',content_type:'15_minute_spotlight',title:'',summary:'',description:'',video_url:'',thumbnail_url:'',duration_seconds:'900',source_name:'',source_url:'',rights_note:''});await client.invalidateQueries({queryKey:['admin-africa-spectacle-episodes']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not create episode.'),
  });
  const updateEpisode = useMutation({
    mutationFn:async({episode,status}:{episode:Episode;status:string})=>{if(status==='published'&&(!episode.video_url||!episode.thumbnail_url||!episode.source_name||!episode.source_url||!episode.rights_note))throw new Error('Publishing requires a video, thumbnail, named source, source URL and documented rights note.');const {error}=await supabase.from('country_story_episodes').update({status,published_at:status==='published'?new Date().toISOString():null,updated_at:new Date().toISOString()}).eq('id',episode.id);if(error)throw error;},
    onSuccess:async()=>{setNotice('Episode status updated.');setErrorMessage('');await client.invalidateQueries({queryKey:['admin-africa-spectacle-episodes']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not update episode status.'),
  });
  const updateCollection = useMutation({
    mutationFn:async({collection,status}:{collection:Collection;status:string})=>{if(status==='published'&&!episodes.data?.some(e=>e.collection_id===collection.id&&e.status==='published'))throw new Error('Publish at least one cleared episode before publishing this country collection.');const {error}=await supabase.from('country_story_collections').update({status,is_published:status==='published',updated_at:new Date().toISOString()}).eq('id',collection.id);if(error)throw error;},
    onSuccess:async()=>{setNotice('Country collection status updated.');setErrorMessage('');await client.invalidateQueries({queryKey:['admin-africa-spectacle-collections']});},
    onError:(e)=>setErrorMessage(e instanceof Error?e.message:'Could not update collection.'),
  });

  const stats=useMemo(()=>({hosts:hosts.data?.length??0,collections:collections.data?.length??0,episodes:episodes.data?.length??0,published:episodes.data?.filter(e=>e.status==='published').length??0}),[hosts.data,collections.data,episodes.data]);

  if(loading)return <div className="mx-auto max-w-6xl px-5 py-20 text-sm">Checking your session…</div>;
  if(!user)return <Navigate to="/auth/sign-in" replace/>;
  if(roles.isLoading)return <div className="mx-auto max-w-6xl px-5 py-20 text-sm">Checking editorial permissions…</div>;
  if(roles.error||!authorised)return <div className="mx-auto max-w-3xl px-5 py-20"><div className="border border-red-200 bg-red-50 p-7"><AlertCircle className="h-7 w-7 text-red-700"/><h1 className="mt-3 font-serif text-2xl text-savannah-950">Access not authorised</h1><p className="mt-2 text-sm text-charcoal-700">Only platform stewards and super administrators can manage the AFRICA SPECTACLE editorial programme.</p><Link to="/" className="mt-5 inline-flex text-sm font-semibold underline">Return to the website</Link></div></div>;

  return <main className="min-h-[70vh] bg-[#f6f0e4] text-[#1c241b]">
    <header className="bg-[#101810] px-5 py-12 text-white sm:px-10"><div className="mx-auto max-w-[1320px]"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#e5c579]">AFRICA SPECTACLE · Secure editorial administration</p><h1 className="mt-3 font-serif text-4xl sm:text-5xl">Country stories & editions</h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">Manage host-nation records, country collections and editorial episodes. Public release is controlled by publication status and database permissions.</p><div className="mt-7 flex flex-wrap gap-3"><Link to="/africa-spectacle" className="border border-white/30 px-4 py-3 text-xs font-bold uppercase tracking-wider">View public programme</Link><button type="button" onClick={()=>void refresh()} className="inline-flex items-center gap-2 border border-[#d7ad46]/60 px-4 py-3 text-xs font-bold uppercase tracking-wider"><RefreshCw className="h-4 w-4"/> Refresh records</button></div></div></header>
    <section className="mx-auto max-w-[1320px] px-5 py-9 sm:px-10">
      <div className="grid gap-3 sm:grid-cols-4">{[{label:'Host nations',value:stats.hosts,Icon:Flag},{label:'Country collections',value:stats.collections,Icon:Layers3},{label:'Editorial episodes',value:stats.episodes,Icon:Clapperboard},{label:'Published episodes',value:stats.published,Icon:CheckCircle2}].map(({label,value,Icon})=><div key={label} className="border border-[#d9cfb9] bg-white p-5"><Icon className="h-5 w-5 text-[#98702c]"/><p className="mt-3 text-xs uppercase tracking-wider text-[#6a695e]">{label}</p><p className="mt-1 font-serif text-3xl">{value}</p></div>)}</div>
      {(notice||errorMessage)&&<div className={`mt-6 border p-4 text-sm ${errorMessage?'border-red-200 bg-red-50 text-red-800':'border-[#d5c59e] bg-white text-[#394333]'}`} role={errorMessage?'alert':'status'}>{errorMessage||notice}</div>}
      <div className="mt-10 grid gap-7 xl:grid-cols-2">
        <section className="border border-[#d9cfb9] bg-white p-6 sm:p-8"><div className="flex items-center gap-3"><Flag className="h-5 w-5 text-[#98702c]"/><h2 className="font-serif text-2xl">Host-nation record</h2></div><form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e:FormEvent)=>{e.preventDefault();createHost.mutate();}}>
          <Field label="Cycle year"><input required type="number" min="2027" max="2200" value={hostForm.cycle_year} onChange={e=>setHostForm(v=>({...v,cycle_year:e.target.value}))}/></Field>
          <Field label="Edition number"><select value={hostForm.edition_number} onChange={e=>setHostForm(v=>({...v,edition_number:e.target.value}))}><option value="1">First edition</option><option value="2">Second edition</option></select></Field>
          <Field label="Country code (ISO 2)"><input required maxLength={2} pattern="[A-Za-z]{2}" value={hostForm.country_code} onChange={e=>setHostForm(v=>({...v,country_code:e.target.value.toUpperCase()}))} placeholder="e.g. KE"/></Field>
          <Field label="Country name"><input required maxLength={100} value={hostForm.country_name} onChange={e=>setHostForm(v=>({...v,country_name:e.target.value}))}/></Field>
          <Field label="Proposed month"><select value={hostForm.proposed_month} onChange={e=>setHostForm(v=>({...v,proposed_month:e.target.value}))}>{MONTHS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}</select></Field>
          <Field label="Host status"><select value={hostForm.status} onChange={e=>setHostForm(v=>({...v,status:e.target.value}))}><option value="proposed">Proposed</option><option value="in_engagement">Engagement in progress</option><option value="confirmed">Confirmed</option><option value="preparing">In preparation</option><option value="deferred">Deferred</option></select></Field>
          <div className="sm:col-span-2"><Field label="Public summary"><textarea required rows={3} maxLength={2000} value={hostForm.summary} onChange={e=>setHostForm(v=>({...v,summary:e.target.value}))}/></Field></div><Field label="Hero image URL"><input type="url" value={hostForm.hero_image_url} onChange={e=>setHostForm(v=>({...v,hero_image_url:e.target.value}))}/></Field><Field label="Image alternative text"><input value={hostForm.hero_image_alt} onChange={e=>setHostForm(v=>({...v,hero_image_alt:e.target.value}))}/></Field><Field label="Image source"><input value={hostForm.image_source} onChange={e=>setHostForm(v=>({...v,image_source:e.target.value}))}/></Field><Field label="Image rights / permission note"><input value={hostForm.image_rights_note} onChange={e=>setHostForm(v=>({...v,image_rights_note:e.target.value}))}/></Field>
          <button disabled={createHost.isPending} className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-[#172116] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-50"><Plus className="h-4 w-4"/>{createHost.isPending?'Saving…':'Create host record'}</button>
        </form></section>
        <section className="border border-[#d9cfb9] bg-white p-6 sm:p-8"><div className="flex items-center gap-3"><Layers3 className="h-5 w-5 text-[#98702c]"/><h2 className="font-serif text-2xl">Country story collection</h2></div><form className="mt-6 grid gap-4" onSubmit={(e:FormEvent)=>{e.preventDefault();createCollection.mutate();}}>
          <Field label="Linked host nation"><select value={collectionForm.host_cycle_id} onChange={e=>{const h=hosts.data?.find(x=>x.id===e.target.value);setCollectionForm(v=>({...v,host_cycle_id:e.target.value,country_code:h?.country_code??v.country_code,country_name:h?.country_name??v.country_name}));}}><option value="">Independent country collection</option>{hosts.data?.map(h=><option key={h.id} value={h.id}>{h.country_name} · {h.cycle_year} · {h.status}</option>)}</select></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Country code"><input required maxLength={2} pattern="[A-Za-z]{2}" value={collectionForm.country_code} onChange={e=>setCollectionForm(v=>({...v,country_code:e.target.value.toUpperCase()}))}/></Field><Field label="Country name"><input required value={collectionForm.country_name} onChange={e=>setCollectionForm(v=>({...v,country_name:e.target.value}))}/></Field></div>
          <Field label="URL slug"><input required pattern="[a-z0-9-]+" value={collectionForm.slug} onChange={e=>setCollectionForm(v=>({...v,slug:e.target.value.toLowerCase()}))} placeholder="country-story-slug"/></Field>
          <Field label="Collection title"><input required maxLength={180} value={collectionForm.title} onChange={e=>setCollectionForm(v=>({...v,title:e.target.value}))}/></Field>
          <Field label="Introduction"><textarea required rows={3} maxLength={3000} value={collectionForm.introduction} onChange={e=>setCollectionForm(v=>({...v,introduction:e.target.value}))}/></Field><Field label="Collection hero image URL"><input type="url" value={collectionForm.hero_image_url} onChange={e=>setCollectionForm(v=>({...v,hero_image_url:e.target.value}))}/></Field><Field label="Image alternative text"><input value={collectionForm.hero_image_alt} onChange={e=>setCollectionForm(v=>({...v,hero_image_alt:e.target.value}))}/></Field>
          <button disabled={createCollection.isPending||!hosts.data} className="inline-flex items-center justify-center gap-2 bg-[#172116] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-50"><Plus className="h-4 w-4"/>{createCollection.isPending?'Saving…':'Create unpublished collection'}</button>
        </form></section>
      </div>
      <section className="mt-10"><div className="flex items-end justify-between gap-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">Programme control</p><h2 className="mt-2 font-serif text-3xl">Host-nation records</h2></div><span className="text-xs text-[#6a695e]">{hosts.data?.length??0} records</span></div><div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{hosts.data?.map(host=><article key={host.id} className="border border-[#d9cfb9] bg-white p-5"><p className="text-[9px] font-bold uppercase tracking-wider text-[#9a7129]">{host.cycle_year} · Edition {host.edition_number} · {MONTHS.find(m=>m.value===host.proposed_month)?.label}</p><h3 className="mt-2 font-serif text-2xl">{host.country_name}</h3><p className="mt-2 text-xs text-[#68675c]">{host.country_code} · {host.status} · {host.is_public?'Public':'Private'}</p><div className="mt-4 flex flex-wrap gap-2"><select aria-label={`Status for ${host.country_name}`} value={host.status} onChange={e=>updateHost.mutate({host,status:e.target.value,is_public:host.is_public})} className="border border-[#d8cfbd] bg-[#fcfaf5] px-2 py-2 text-xs"><option value="inaugural">Inaugural</option><option value="proposed">Proposed</option><option value="in_engagement">Engagement in progress</option><option value="confirmed">Confirmed</option><option value="preparing">Preparing</option><option value="live">Live</option><option value="completed">Completed</option><option value="deferred">Deferred</option><option value="cancelled">Cancelled</option></select><button type="button" disabled={updateHost.isPending} onClick={()=>updateHost.mutate({host,status:host.status,is_public:!host.is_public})} className="border border-[#cfc5b2] px-3 py-2 text-xs">{host.is_public?'Hide from public':'Make public'}</button></div></article>)}</div></section>
      <section className="mt-10 border border-[#d9cfb9] bg-white p-6 sm:p-8"><div className="flex items-center gap-3"><Clapperboard className="h-5 w-5 text-[#98702c]"/><h2 className="font-serif text-2xl">Create an editorial episode</h2></div><form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e:FormEvent)=>{e.preventDefault();createEpisode.mutate();}}>
        <Field label="Country collection"><select required value={episodeForm.collection_id} onChange={e=>setEpisodeForm(v=>({...v,collection_id:e.target.value}))}><option value="">Select a collection</option>{collections.data?.map(c=><option key={c.id} value={c.id}>{c.country_name} — {c.title}</option>)}</select></Field>
        <Field label="Content type"><select value={episodeForm.content_type} onChange={e=>setEpisodeForm(v=>({...v,content_type:e.target.value,duration_seconds:e.target.value==='15_minute_spotlight'?'900':v.duration_seconds}))}>{CONTENT_TYPES.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></Field>
        <Field label="URL slug"><input required pattern="[a-z0-9-]+" value={episodeForm.slug} onChange={e=>setEpisodeForm(v=>({...v,slug:e.target.value.toLowerCase()}))}/></Field>
        <Field label="Episode title"><input required maxLength={180} value={episodeForm.title} onChange={e=>setEpisodeForm(v=>({...v,title:e.target.value}))}/></Field>
        <Field label="Summary"><textarea required rows={2} maxLength={1000} value={episodeForm.summary} onChange={e=>setEpisodeForm(v=>({...v,summary:e.target.value}))}/></Field>
        <Field label="Description"><textarea rows={2} maxLength={5000} value={episodeForm.description} onChange={e=>setEpisodeForm(v=>({...v,description:e.target.value}))}/></Field>
        <Field label="Video URL"><input type="url" value={episodeForm.video_url} onChange={e=>setEpisodeForm(v=>({...v,video_url:e.target.value}))} placeholder="https://…"/></Field>
        <Field label="Thumbnail URL"><input type="url" value={episodeForm.thumbnail_url} onChange={e=>setEpisodeForm(v=>({...v,thumbnail_url:e.target.value}))} placeholder="https://…"/></Field>
        <Field label="Duration (seconds)"><input type="number" min="1" value={episodeForm.duration_seconds} onChange={e=>setEpisodeForm(v=>({...v,duration_seconds:e.target.value}))}/></Field>
        <Field label="Source / rights holder"><input value={episodeForm.source_name} onChange={e=>setEpisodeForm(v=>({...v,source_name:e.target.value}))}/></Field>
        <Field label="Source URL"><input type="url" value={episodeForm.source_url} onChange={e=>setEpisodeForm(v=>({...v,source_url:e.target.value}))}/></Field>
        <Field label="Rights and permission note"><textarea rows={2} value={episodeForm.rights_note} onChange={e=>setEpisodeForm(v=>({...v,rights_note:e.target.value}))}/></Field>
        <button disabled={createEpisode.isPending||!collections.data?.length} className="md:col-span-2 inline-flex items-center justify-center gap-2 bg-[#172116] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-50"><Plus className="h-4 w-4"/>{createEpisode.isPending?'Saving…':'Save episode as draft'}</button>
      </form><p className="mt-4 text-xs leading-relaxed text-[#777366]">Publication requires an actual video, thumbnail, named source, source URL and a documented rights/permission note. A 15-minute Spotlight must be exactly 900 seconds.</p></section>
      <section className="mt-10"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#9a7129]">Editorial workflow</p><h2 className="mt-2 font-serif text-3xl">Collections & episodes</h2></div><p className="text-xs text-[#6a695e]">Draft → Production → Editorial review → Published</p></div>
        <div className="mt-5 space-y-4">{collections.data?.map(c=><article key={c.id} className="border border-[#d9cfb9] bg-white p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-wider text-[#9a7129]">{c.country_name} · {c.slug}</p><h3 className="mt-1 font-serif text-2xl">{c.title}</h3><p className="mt-2 text-sm text-[#68675c]">{c.introduction}</p></div><span className="border border-[#d9cfb9] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">{c.is_published?'Public':'Unpublished'} · {c.status}</span></div><div className="mt-4 flex flex-wrap gap-2"><button type="button" disabled={updateCollection.isPending||c.is_published} onClick={()=>updateCollection.mutate({collection:c,status:'published'})} className="border border-[#9a7129] px-3 py-2 text-xs font-semibold disabled:opacity-40">Publish collection</button><button type="button" disabled={updateCollection.isPending||!c.is_published} onClick={()=>updateCollection.mutate({collection:c,status:'planned'})} className="border border-[#b9b19f] px-3 py-2 text-xs font-semibold disabled:opacity-40">Unpublish collection</button></div><div className="mt-5 space-y-3">{episodes.data?.filter(e=>e.collection_id===c.id).map(e=><div key={e.id} className="border-t border-[#e6dece] pt-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[9px] font-bold uppercase tracking-wider text-[#9a7129]">{e.content_type.replace(/_/g,' ')} · {e.status}</p><h4 className="mt-1 font-serif text-xl">{e.title}</h4><p className="mt-1 text-sm text-[#68675c]">{e.summary}</p></div><div className="flex flex-wrap gap-2">{(['draft','in_production','editorial_review','published','archived'] as const).filter(status=>status!==e.status).map(status=><button key={status} type="button" disabled={updateEpisode.isPending} onClick={()=>updateEpisode.mutate({episode:e,status})} className="border border-[#cfc5b2] px-2.5 py-1.5 text-[10px] font-semibold capitalize disabled:opacity-40">{status.replace(/_/g,' ')}</button>)}</div></div>{e.video_url&&<a href={e.video_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-[#77551f] underline">Open video asset</a>}</div>)}</div></article>)}</div>
      </section>
      <div className="mt-10 flex items-center gap-2 border-t border-[#d9cfb9] pt-6 text-xs text-[#6a695e]"><ShieldCheck className="h-4 w-4"/> Database row-level security remains the final authority; this interface does not replace it.</div>
    </section>
  </main>;
}

function Field({label,children}:{label:string;children:ReactNode}) {
  return <label className="block text-xs font-semibold text-[#46483e]">{label}<div className="mt-1.5 [&_input]:w-full [&_input]:border [&_input]:border-[#d8cfbd] [&_input]:bg-[#fcfaf5] [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-sm [&_input]:text-[#1c241b] [&_select]:w-full [&_select]:border [&_select]:border-[#d8cfbd] [&_select]:bg-[#fcfaf5] [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-sm [&_textarea]:w-full [&_textarea]:border [&_textarea]:border-[#d8cfbd] [&_textarea]:bg-[#fcfaf5] [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-sm [&_textarea]:text-[#1c241b]">{children}</div></label>;
}
