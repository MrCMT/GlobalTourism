import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowUpRight, CheckCircle2, Copy, Globe2, Mail, QrCode, Share2, ShieldCheck, Vote } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useAuth } from '../hooks/useAuth';

type Campaign = { id:string; slug:string; title:string; subtitle:string; introduction:string; edition_year:number; status:string; starts_at:string|null; ends_at:string|null; is_public:boolean; results_public:boolean; rules_text:string };
type Evidence = { id:string; publisher:string; source_title:string; source_url:string; evidence_note:string; is_primary:boolean };
type Option = { id:string; country_code:string; country_name:string; destination_name:string; region_name:string|null; description:string; image_url:string|null; image_alt:string|null; vote_count:number|null; display_order:number; selection_rationale:string|null; evidence_summary:string|null; source_name:string|null; source_url:string|null; destination_vote_evidence:Evidence[] };
type VoteCount = { campaign_id:string; option_id:string; vote_count:number|null };
type OwnVote = { id:string; option_id:string };

const VOTE_PATH = '/vote/next-africa-destination';

function formatDate(value:string|null) {
  if (!value) return '';
  return new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));
}

export function DestinationVotePage() {
  const { user, loading:authLoading } = useAuth();
  const queryClient = useQueryClient();
  const [email,setEmail] = useState('');
  const [selected,setSelected] = useState('');
  const [otpSent,setOtpSent] = useState(false);
  const [sending,setSending] = useState(false);
  const [voting,setVoting] = useState(false);
  const [message,setMessage] = useState('');
  const [errorMessage,setErrorMessage] = useState('');
  const [showVoteModal,setShowVoteModal] = useState(false);
  const [searchParams] = useSearchParams();
  useEffect(()=>{if(searchParams.get('open')==='1')setShowVoteModal(true);},[searchParams]);
  const url = typeof window !== 'undefined' ? window.location.origin + VOTE_PATH : VOTE_PATH;
  const shareText = 'Which African destination should the world discover next? Follow the AFRICA SPECTACLE global destination vote and share the invitation.';
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=480x480&format=svg&margin=16&data=' + encodeURIComponent(url);
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(shareText);

  const campaign = useQuery({
    queryKey:['destination-vote-campaign'],
    queryFn:async()=>{const {data,error}=await supabase.from('destination_vote_campaigns').select('id,slug,title,subtitle,introduction,edition_year,status,starts_at,ends_at,is_public,results_public,rules_text').eq('is_public',true).in('status',['draft','scheduled','open']).gte('edition_year',new Date().getFullYear()).order('edition_year',{ascending:true}).order('created_at',{ascending:false}).limit(1).maybeSingle();if(error)throw error;return data as Campaign|null;},
  });
  const options = useQuery({
    queryKey:['destination-vote-options',campaign.data?.id],
    enabled:Boolean(campaign.data?.id),
    queryFn:async()=>{const {data,error}=await supabase.from('destination_vote_options').select('id,country_code,country_name,destination_name,region_name,description,image_url,image_alt,display_order,selection_rationale,evidence_summary,source_name,source_url,destination_vote_evidence(id,publisher,source_title,source_url,evidence_note,is_primary)').eq('campaign_id',campaign.data!.id).eq('is_public',true).eq('is_active',true).not('host_country_bid_id','is',null).order('display_order').order('country_name');if(error)throw error;return (data??[]) as Option[];},
    refetchInterval:30_000,
    refetchIntervalInBackground:false,
  });
  const voteCounts = useQuery({
    queryKey:['destination-vote-counts',campaign.data?.id],
    enabled:Boolean(campaign.data?.id),
    queryFn:async()=>{const {data,error}=await supabase.from('destination_vote_counts_public').select('campaign_id,option_id,vote_count').eq('campaign_id',campaign.data!.id);if(error)throw error;return (data??[]) as VoteCount[];},
    refetchInterval:30_000,
    refetchIntervalInBackground:false,
  });

  const ownVote = useQuery({
    queryKey:['destination-vote-own',campaign.data?.id,user?.id],
    enabled:Boolean(campaign.data?.id&&user),
    queryFn:async()=>{const {data,error}=await supabase.from('destination_votes').select('id,option_id').eq('campaign_id',campaign.data!.id).maybeSingle();if(error)throw error;return data as OwnVote|null;},
  });

  const now = Date.now();
  const votingOpen = Boolean(campaign.data?.status==='open'&&campaign.data.starts_at&&campaign.data.ends_at&&now>=new Date(campaign.data.starts_at).getTime()&&now<new Date(campaign.data.ends_at).getTime());
  const resultsVisible = Boolean(campaign.data?.results_public && ['closed','results_published','archived'].includes(campaign.data.status));
  const optionsWithVotes = useMemo(()=>{
    const counts = new Map((voteCounts.data??[]).map(item=>[item.option_id,item.vote_count]));
    return (options.data??[]).map(option=>({...option,vote_count:counts.get(option.id)??null}));
  },[options.data,voteCounts.data]);
  const totalVotes = useMemo(()=>optionsWithVotes.reduce((sum,item)=>sum+Number(item.vote_count||0),0),[optionsWithVotes]);
  const regionGroups = useMemo(()=>{const groups=new Map<string,Option[]>();for(const option of optionsWithVotes){const region=option.region_name||'Africa';const items=groups.get(region)??[];items.push(option);groups.set(region,items);}return Array.from(groups,([region,items])=>({region,items}));},[optionsWithVotes]);

  async function requestEmailLink(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setErrorMessage('');setMessage('');
    const clean=email.trim().toLowerCase();
    if(!clean){setErrorMessage('Enter your email address.');return;}
    setSending(true);
    try {
      const {error}=await supabase.auth.signInWithOtp({email:clean,options:{emailRedirectTo:url+'?open=1',shouldCreateUser:true}});
      if(error)throw error;
      setOtpSent(true);
      setMessage('A secure sign-in link has been sent. Open it from the same device or browser to return here and cast your vote.');
    } catch(e) {setErrorMessage(e instanceof Error?e.message:'We could not send the sign-in link. Please try again.');}
    finally {setSending(false);}
  }

  async function castVote() {
    if(!campaign.data||!selected)return;
    setVoting(true);setErrorMessage('');setMessage('');
    try {
      const {error}=await supabase.from('destination_votes').insert({campaign_id:campaign.data.id,option_id:selected,user_id:user!.id});
      if(error)throw error;
      setMessage('Your vote has been recorded. Thank you for helping shape the next chapter.');
      setShowVoteModal(false);
      await Promise.all([
        queryClient.invalidateQueries({queryKey:['destination-vote-options',campaign.data.id]}),
        queryClient.invalidateQueries({queryKey:['destination-vote-counts',campaign.data.id]}),
        queryClient.invalidateQueries({queryKey:['destination-vote-own',campaign.data.id,user?.id]}),
      ]);
    } catch(e) {
      const msg=e instanceof Error?e.message:'We could not record your vote.';
      setErrorMessage(msg.includes('destination_votes_campaign_id_user_id_key')||msg.includes('duplicate key')?'This account has already voted in this campaign. Thank you for taking part.':msg);
      await queryClient.invalidateQueries({queryKey:['destination-vote-own',campaign.data.id,user?.id]});
    } finally {setVoting(false);}
  }

  async function share() {
    try {
      if(navigator.share) await navigator.share({title:'THE WORLD CHOOSES — AFRICA DESTINATION VOTE',text:shareText,url});
      else {await navigator.clipboard.writeText(url);setMessage('Voting link copied. Share it across your social channels.');}
    } catch { /* User may dismiss the native share sheet. */ }
  }
  async function copyLink() {
    try {await navigator.clipboard.writeText(url);setMessage('Voting link copied to your clipboard.');}
    catch {setErrorMessage('Copy is unavailable in this browser. Select and copy the voting link below.');}
  }

  return <main className="min-h-screen bg-[#f5efe3] text-[#1b251b]">
    {showVoteModal&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="destination-vote-modal-title" onMouseDown={e=>{if(e.target===e.currentTarget)setShowVoteModal(false);}}>
      <section className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-[#f5efe3] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#d8c9a8] bg-[#101810] px-5 py-5 text-white sm:px-7"><div><p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-[#e5c579]">AFRICA SPECTACLE · THE WORLD CHOOSES</p><h2 id="destination-vote-modal-title" className="mt-2 font-serif text-2xl sm:text-3xl">Choose the next destination.</h2><p className="mt-2 text-xs text-white/65">Your place on this page is preserved while you vote.</p></div><button type="button" onClick={()=>setShowVoteModal(false)} aria-label="Close destination vote" className="shrink-0 border border-white/30 px-3 py-2 text-xs font-bold uppercase">Close ×</button></div>
        <div className="overflow-y-auto p-5 sm:p-7">
          {!campaign.data?.is_public?<p className="text-sm text-[#666456]">The public campaign is being prepared. Please return when the destination shortlist is announced.</p>:<>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#666456]"><span>{options.data?.length??0} eligible destinations · {votingOpen?'Voting is open':campaign.data.status==='draft'?'Voting has not opened':'Voting closed'}</span><button type="button" onClick={()=>{void Promise.all([options.refetch(),voteCounts.refetch()]);}} className="border border-[#b89a5a] px-3 py-2 font-bold uppercase">Refresh now</button></div>
            <div className="grid gap-3 sm:grid-cols-2">{(options.data??[]).map(option=><button type="button" key={option.id} onClick={()=>setSelected(option.id)} className={`flex gap-3 border p-3 text-left transition ${selected===option.id?'border-[#9a7129] bg-[#f0e4c8]':'border-[#ded4c0] bg-white hover:border-[#b89a5a]'}`}>
              <div className="h-20 w-24 shrink-0 bg-[#172318]">{option.image_url?<img src={option.image_url} alt={option.image_alt||option.destination_name} className="h-full w-full object-cover"/>:<div className="flex h-full items-center justify-center text-[#e5c579]"><Globe2 className="h-7 w-7"/></div>}</div>
              <div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-wider text-[#99722c]">{option.region_name||'Africa'} · {option.country_name}</p><p className="mt-1 font-serif text-lg">{option.destination_name}</p><p className="mt-2 text-xs text-[#666456]">{(votingOpen||resultsVisible)?Number(option.vote_count).toLocaleString()+' votes':'Results pending'}{(votingOpen||resultsVisible)&&totalVotes? ` · ${Math.round(Number(option.vote_count)/totalVotes*100)}%`:''}</p></div>
              <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${selected===option.id?'border-[#99722c] bg-[#99722c] ring-2 ring-[#99722c]/25':'border-[#aaa18e]'}`}/>
            </button>)}</div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8c9a8] pt-4"><p className="text-xs text-[#777366]">Live totals refresh every 30 seconds. Last updated: {voteCounts.dataUpdatedAt?new Date(voteCounts.dataUpdatedAt).toLocaleTimeString():'waiting for first update'}.</p><button type="button" onClick={()=>options.refetch()} className="border border-[#b89a5a] px-3 py-2 text-xs font-bold uppercase">Refresh totals</button></div>
            {ownVote.data&&<p className="mt-4 text-sm font-semibold text-green-800">Your vote has already been recorded for this campaign.</p>}
            {votingOpen&&!ownVote.data&&!user&&<form onSubmit={requestEmailLink} className="mt-5 border-t border-[#d8c9a8] pt-5"><p className="text-sm font-semibold">Sign in securely to cast your vote.</p><p className="mt-1 text-xs leading-5 text-[#777366]">One verified email account may vote once. Your identity and individual vote are never shown publicly.</p><div className="mt-3 flex flex-col gap-2 sm:flex-row"><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" className="min-h-11 flex-1 border border-[#d7cfbd] bg-white px-3 text-sm"/><button disabled={sending} className="min-h-11 bg-[#101810] px-5 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-50">{sending?'Sending secure link':'Email me a secure link'}</button></div>{otpSent&&<p className="mt-3 text-sm text-green-800" role="status">{message}</p>}{errorMessage&&<p className="mt-3 text-sm text-red-800" role="alert">{errorMessage}</p>}</form>}
            {votingOpen&&user&&!ownVote.data&&<div className="mt-5 border-t border-[#d8c9a8] pt-5"><p className="text-xs text-[#666456]">Signed in as <strong>{user.email}</strong></p>{!user.email_confirmed_at&&<p className="mt-2 text-xs text-amber-800">Verify your email before voting.</p>}<button type="button" onClick={castVote} disabled={!selected||voting||!user.email_confirmed_at} className="mt-3 min-h-11 bg-[#101810] px-5 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-40">{voting?'Recording your vote':'Confirm my destination vote'}</button></div>}
            {!votingOpen&&<p className="mt-4 text-xs text-[#777366]">The ballot is not currently open. You can still explore eligible destinations and view results when published.</p>}
          </>}
        </div>
      </section>
    </div>}

    <section className="relative isolate overflow-hidden bg-[#0b160d] text-white">
      <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2200&q=90" alt="African wilderness at the edge of a new journey" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071009]/95 via-[#071009]/75 to-[#071009]/40"/>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-10 sm:pb-28 sm:pt-28">
        <p className="text-[10px] font-extrabold uppercase tracking-[.34em] text-[#e5c579]">AFRICA SPECTACLE · A GLOBAL PUBLIC INVITATION</p>
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">THE WORLD<br/><span className="text-[#e5c579]">CHOOSES.</span></h1>
        <p className="mt-7 max-w-2xl font-serif text-2xl leading-relaxed text-[#f2e5c7] sm:text-3xl">Which African destination should the world discover next?</p>
        <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">This is your invitation to help shape the next chapter of AFRICA SPECTACLE. Explore the evidence-backed destination shortlist and share the invitation. {votingOpen ? "The official voting window is open." : "Voting opens only when the campaign’s approved candidates, dates and safeguards are ready."}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={()=>setShowVoteModal(true)} disabled={!votingOpen} className="inline-flex items-center gap-3 bg-[#e2c16e] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#171b12] enabled:hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60">{votingOpen ? 'Cast your vote' : 'Voting not yet open'} <Vote className="h-4 w-4"/></button>
          <button onClick={share} className="inline-flex items-center gap-3 border border-white/45 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-white"><Share2 className="h-4 w-4"/> Share the campaign</button>
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_340px] lg:py-20">
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#9a7129]">The public destination vote</p>
        <h2 className="mt-4 font-serif text-4xl sm:text-5xl">{campaign.data?.subtitle??'AFRICA DESTINATION VOTE'}</h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#5b5b50]">{campaign.data?.introduction??'A global invitation to help shape the next chapter of AFRICA SPECTACLE.'}</p>
        {campaign.isLoading&&<p className="mt-8 text-sm text-[#777366]">Loading the destination vote…</p>}
        {campaign.error&&<p className="mt-8 text-sm text-red-800">The voting campaign is temporarily unavailable. Please try again shortly.</p>}
        {campaign.data&&!campaign.data.is_public&&<p className="mt-8 rounded-xl border border-[#d7c9a7] bg-white p-5 text-sm">The public campaign is being prepared. Please return soon.</p>}
        {campaign.data?.is_public&&<>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-[#686858]">
            <span className="border border-[#c8b98e] px-3 py-2">Next chapter · {campaign.data.edition_year}</span>
            <span className="border border-[#c8b98e] px-3 py-2">{campaign.data.status==='open'?'Voting window announced':campaign.data.status==='draft'?'Candidate destinations in preparation':campaign.data.status==='scheduled'?'Voting opens soon':campaign.data.status==='closed'?'Voting closed':campaign.data.status==='results_published'?'Results published':'Campaign archived'}</span>
          </div>
          {campaign.data.status==='draft'&&<div className="mt-8 border-l-2 border-[#bd984b] bg-white/65 p-6"><h3 className="font-serif text-2xl">{options.data?.length?'The candidate destinations are being introduced.':'The destination shortlist is being prepared.'}</h3><p className="mt-3 text-sm leading-7 text-[#656153]">{options.data?.length?'Explore the published candidates and share this invitation. Voting will open after the full shortlist and official dates are announced.':'We are assembling a considered shortlist of African destinations with credible local interest, cultural and environmental integrity, visitor readiness and a meaningful story to share. The vote will open when the candidates and voting dates are formally announced.'}</p></div>}
          {options.data&&options.data.length>0&&<div className="mt-10">
            <div className="flex items-end justify-between gap-4"><h3 className="font-serif text-3xl">Meet the destinations.</h3><span className="text-xs text-[#777366]">{options.data.length} candidates</span></div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {regionGroups.map(group=><section key={group.region} className="md:col-span-2"><div className="mb-5 mt-8 border-b border-[#cdbb94] pb-3"><p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-[#99722c]">{group.region}</p></div><div className="grid gap-5 md:grid-cols-2">{group.items.map(option=><article className="overflow-hidden border border-[#ded4c0] bg-white">
                <div className="relative aspect-[16/9] bg-[#172318]">{option.image_url?<img src={option.image_url} alt={option.image_alt||option.destination_name} className="h-full w-full object-cover"/>:<div className="flex h-full items-center justify-center text-[#e5c579]"><Globe2 className="h-12 w-12"/></div>}<span className="absolute bottom-3 left-3 bg-[#0b160d]/85 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">{option.country_name}</span></div>
                <div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9a7129]">{option.region_name||'Africa'}</p><h4 className="mt-2 font-serif text-2xl">{option.destination_name}</h4><p className="mt-3 text-sm leading-7 text-[#666456]">{option.description}</p>{option.selection_rationale&&<p className="mt-3 text-xs leading-6 text-[#777366]"><strong>Why it is included:</strong> {option.selection_rationale}</p>}{(option.destination_vote_evidence?.length||option.source_url)&&<div className="mt-4 border-t border-[#eee6d8] pt-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#99722c]">Evidence and references</p><div className="mt-2 space-y-2">{(option.destination_vote_evidence||[]).map(source=><p key={source.id} className="text-xs leading-5 text-[#666456]"><a href={source.source_url} target="_blank" rel="noreferrer" className="font-semibold underline">{source.source_title}</a> · {source.publisher}<br/>{source.evidence_note}</p>)}{(!option.destination_vote_evidence||option.destination_vote_evidence.length===0)&&option.source_url&&<p className="text-xs"><a href={option.source_url} target="_blank" rel="noreferrer" className="font-semibold underline">{option.source_name||'View supporting source'}</a></p>}</div></div>}
                  {votingOpen&&user&&!ownVote.data&&<label className="mt-5 flex cursor-pointer items-center gap-3 border-t border-[#eee6d8] pt-4 text-sm font-semibold"><input type="radio" name="destination-choice" checked={selected===option.id} onChange={()=>setSelected(option.id)} className="h-4 w-4 accent-[#99722c]"/> I choose this destination</label>}
                  {ownVote.data?.option_id===option.id&&<p className="mt-5 border-t border-[#eee6d8] pt-4 text-xs font-bold uppercase tracking-wider text-green-800">Your choice</p>}
                  {resultsVisible&&<div className="mt-5 border-t border-[#eee6d8] pt-4"><div className="flex justify-between text-xs"><span>Votes</span><strong>{Number(option.vote_count).toLocaleString()}</strong></div><div className="mt-2 h-2 bg-[#eee8dc]"><div className="h-2 bg-[#b28b3d]" style={{width:totalVotes?((Number(option.vote_count)/totalVotes)*100)+'%':'0%'}}/></div><p className="mt-1 text-right text-[10px] text-[#777366]">{totalVotes?Math.round(Number(option.vote_count)/totalVotes*100):0}%</p></div>}
                </div>
              </article>)}</div></section>)}
            </div>
          </div>}
          {options.data?.length===0&&campaign.data.status!=='draft'&&<p className="mt-8 rounded-xl border border-[#d7c9a7] bg-white p-5 text-sm">The candidate destinations are not yet published. The voting window will be announced with the approved shortlist.</p>}
          <div id="cast-your-vote" className="mt-12 scroll-mt-28 border border-[#d8c9ad] bg-white p-6 sm:p-8">
            <p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-[#9a7129]">Have your say</p>
            <h3 className="mt-3 font-serif text-3xl">One voice. One verified vote.</h3>
            <p className="mt-3 text-sm leading-7 text-[#666456]">To protect the integrity of the result, voting requires a verified email account. One account can vote once in this campaign. No voter email or individual vote is displayed publicly.</p>
            <p className="mt-2 text-xs text-[#777366]">Your email is used for account verification and vote integrity. Read our <Link to="/privacy" className="underline">privacy notice</Link>.</p>
            {authLoading?<p className="mt-5 text-sm">Checking your sign-in…</p>:!votingOpen?<p className="mt-5 text-sm text-[#777366]">Voting is not open yet. The approved shortlist and official voting dates will be announced here.</p>:!user?<form onSubmit={requestEmailLink} className="mt-6 max-w-xl">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#555747]" htmlFor="vote-email">Your email address</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row"><input id="vote-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="min-h-12 flex-1 border border-[#d7cfbd] px-4 text-sm outline-none focus:border-[#a77d32]"/><button disabled={sending} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#101810] px-5 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-50">{sending?'Sending…':<><Mail className="h-4 w-4"/> Email me a secure link</>}</button></div>
              {otpSent&&<p className="mt-3 text-sm text-green-800" role="status">{message}</p>}
            </form>:ownVote.data?<p className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-800"><CheckCircle2 className="h-5 w-5"/> Your vote has already been recorded.</p>:!votingOpen?<p className="mt-5 text-sm text-[#777366]">Voting is not open yet. The approved shortlist and official voting dates will be announced here.</p>:<div className="mt-6">
              <p className="text-sm text-[#555747]">Signed in as <strong>{user.email}</strong></p>
              {!user.email_confirmed_at&&<p className="mt-2 text-sm text-amber-800">Please verify your email before voting. Open the sign-in link sent to your inbox.</p>}
              <button onClick={castVote} disabled={!selected||voting||!user.email_confirmed_at} className="mt-5 inline-flex min-h-12 items-center gap-3 bg-[#a77d32] px-6 text-xs font-extrabold uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-40">{voting?'Recording your vote':'Confirm my destination vote'} <ArrowUpRight className="h-4 w-4"/></button>
            </div>}
            {(message&&!otpSent)&&<p className="mt-4 text-sm text-green-800" role="status">{message}</p>}
            {errorMessage&&<p className="mt-4 text-sm text-red-800" role="alert">{errorMessage}</p>}
            <p className="mt-6 border-t border-[#eee6d8] pt-5 text-xs leading-6 text-[#777366]">Voting dates: {campaign.data.starts_at?formatDate(campaign.data.starts_at):'To be announced'} {campaign.data.ends_at?'— '+formatDate(campaign.data.ends_at):''}</p>
          </div>
        </>}
      </div>
      <aside className="space-y-6">
        <div className="border border-[#d8c9a8] bg-white p-6">
          <div className="flex items-center gap-3"><QrCode className="h-5 w-5 text-[#99722c]"/><p className="text-[10px] font-extrabold uppercase tracking-[.2em]">Scan. Discover. Choose.</p></div>
          <div className="mx-auto mt-5 aspect-square max-w-[250px] bg-white p-3"><img src={qrUrl} alt="QR code linking to the AFRICA SPECTACLE global destination vote" className="h-full w-full" loading="lazy"/></div>
          <p className="mt-4 text-center text-xs leading-6 text-[#777366]">Scan this code to open the global destination vote on a phone.</p>
          <a href={qrUrl} target="_blank" rel="noreferrer" className="mt-4 block text-center text-xs font-bold uppercase tracking-wider text-[#8a6628] underline">Open QR code to save or print</a>
        </div>
        <div className="border border-[#d8c9a8] bg-[#101810] p-6 text-white">
          <Share2 className="h-6 w-6 text-[#e5c579]"/>
          <h3 className="mt-4 font-serif text-2xl">Take the invitation worldwide.</h3>
          <p className="mt-3 text-sm leading-7 text-white/70">Share the vote with friends, communities, travel networks and audiences across the world.</p>
          <button onClick={share} className="mt-5 flex w-full items-center justify-center gap-2 bg-[#e2c16e] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#171b12]">Share campaign <Share2 className="h-4 w-4"/></button>
          <button onClick={copyLink} className="mt-3 flex w-full items-center justify-center gap-2 border border-white/25 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white">Copy voting link <Copy className="h-4 w-4"/></button>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[10px] font-bold uppercase tracking-wider">
            <a className="border border-white/20 px-2 py-3 hover:bg-white/5" href={"https://wa.me/?text="+encodedText+"%20"+encodedUrl} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="border border-white/20 px-2 py-3 hover:bg-white/5" href={"https://www.facebook.com/sharer/sharer.php?u="+encodedUrl} target="_blank" rel="noreferrer">Facebook</a>
            <a className="border border-white/20 px-2 py-3 hover:bg-white/5" href={"https://twitter.com/intent/tweet?text="+encodedText+"&url="+encodedUrl} target="_blank" rel="noreferrer">X</a>
            <a className="border border-white/20 px-2 py-3 hover:bg-white/5" href={"https://www.linkedin.com/sharing/share-offsite/?url="+encodedUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="mt-5 border-t border-white/15 pt-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#e5c579]">Permanent campaign link</p><p className="mt-2 break-all text-xs text-white/80">{url}</p></div>
        </div>
        <div className="border border-[#d8c9a8] bg-white p-6"><ShieldCheck className="h-6 w-6 text-[#99722c]"/><h3 className="mt-3 font-serif text-xl">A vote that informs. A process that protects.</h3><p className="mt-2 text-sm leading-7 text-[#666456]">The public result is advisory. Final destination selection requires local consultation, host consent, safety and conservation assessment, institutional engagement and delivery readiness.</p></div>
      </aside>
    </section>
    <footer className="border-t border-[#ded4c0] bg-[#101810] px-5 py-8 text-center text-xs text-white/60"><p className="font-bold uppercase tracking-[.2em] text-[#e5c579]">AFRICA SPECTACLE</p><p className="mt-2">THE WORLD COMES TO WITNESS AFRICA.</p><Link to="/africa-spectacle" className="mt-4 inline-flex items-center gap-2 text-[#e5c579]">Explore the platform <ArrowUpRight className="h-3.5 w-3.5"/></Link></footer>
  </main>;
}
