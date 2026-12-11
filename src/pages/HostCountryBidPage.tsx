import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft, LockKeyhole, Send, ShieldCheck, FileUp } from 'lucide-react';
import { supabase } from '../services/supabase/client';
import { useAuth } from '../hooks/useAuth';

type Authorization = { id:string; country_code:string; representative_name:string; official_title:string; institution_name:string; institution_type:string; representative_email:string; authorization_reference:string };
const initialForm = { country_code:'', country_name:'', proposed_host_city:'', proposed_host_region:'', proposed_edition_year:'2029', proposed_edition_number:'1', proposed_start_date:'', proposed_end_date:'', bidding_institution:'', institution_type:'ministry_foreign_affairs', representative_name:'', representative_title:'', representative_email:'', official_website:'', official_contact_email:'', official_contact_phone:'', hosting_vision:'', programme_proposal:'', accommodation_capacity:'', transport_infrastructure:'', security_plan_summary:'', conservation_plan_summary:'', government_endorsement_summary:'', supporting_evidence_url:'' };

export function HostCountryBidPage() {
  const { user, loading } = useAuth();
  const [form,setForm] = useState(initialForm);
  const [notice,setNotice] = useState('');
  const [errorMessage,setErrorMessage] = useState('');
  const [selectedFiles,setSelectedFiles] = useState<File[]>([]);
  const authorization = useQuery({
    queryKey:['host-bid-authorization',user?.id,user?.email],
    enabled:Boolean(user?.email),
    queryFn:async()=>{const {data,error}=await supabase.from('host_country_bid_authorizations').select('id,country_code,representative_name,official_title,institution_name,institution_type,representative_email,authorization_reference').eq('representative_email',user!.email!.toLowerCase()).eq('status','active');if(error)throw error;return (data??[]) as Authorization[];},
  });
  const submitBid = useMutation({
    mutationFn:async()=>{
      if(!user)throw new Error('Sign in before submitting a national bid.');
      const auth = authorization.data?.find(a=>a.country_code===form.country_code.toUpperCase());
      if(!auth)throw new Error('This account is not authorised to submit a bid for the selected country.');
      const allowedTypes=['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      for(const file of selectedFiles){if(file.size>25*1024*1024)throw new Error('Each supporting document must be 25 MB or smaller.');if(!allowedTypes.includes(file.type))throw new Error('Supporting documents must be PDF, DOC or DOCX files.');}
      const payload={...form,country_code:form.country_code.trim().toUpperCase(),proposed_edition_year:Number(form.proposed_edition_year),proposed_edition_number:Number(form.proposed_edition_number),submitted_by:user.id,representative_email:user.email!.toLowerCase()};
      const {data:created,error}=await supabase.from('host_country_bids').insert(payload).select('id').single();
      if(error)throw error;
      const attachmentWarnings:string[]=[];
      for(const [index,file] of selectedFiles.entries()){
        const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
        const storagePath=user.id+'/'+created.id+'/'+Date.now()+'-'+index+'-'+safeName;
        const {error:uploadError}=await supabase.storage.from('host-bid-documents').upload(storagePath,file,{contentType:file.type,upsert:false});
        if(uploadError){attachmentWarnings.push(file.name+': '+uploadError.message);continue;}
        const {error:documentError}=await supabase.from('host_country_bid_documents').insert({bid_id:created.id,document_title:file.name,document_type:'other',storage_path:storagePath,uploaded_by:user.id});
        if(documentError)attachmentWarnings.push(file.name+': '+documentError.message);
      }
      return {bidId:created.id,attachmentWarnings};
    },
    onSuccess:(result)=>{setNotice('National bid submitted. Reference: '+result.bidId+'. The confidential application is now in institutional review.'+(result.attachmentWarnings.length?' Some attachments need to be resubmitted: '+result.attachmentWarnings.join('; '):''));setErrorMessage('');setForm(initialForm);setSelectedFiles([]);},
    onError:e=>setErrorMessage(e instanceof Error?e.message:'The bid could not be submitted. Please check the information and try again.'),
  });
  const permittedCountries = useMemo(()=>new Set((authorization.data??[]).map(a=>a.country_code)),[authorization.data]);
  if(loading)return <main className="min-h-screen bg-[#f5efe3] p-10">Checking secure access…</main>;
  if(!user)return <main className="min-h-screen bg-[#f5efe3] px-5 py-20"><div className="mx-auto max-w-2xl border border-[#d8c9a8] bg-white p-8"><LockKeyhole className="h-8 w-8 text-[#99722c]"/><h1 className="mt-5 font-serif text-3xl">National host bidding is restricted.</h1><p className="mt-4 text-sm leading-7 text-[#666456]">Sign in with your official institutional account to continue. Only representatives formally authorised by AFRICA SPECTACLE can submit a national bid.</p><Link to="/auth/sign-in?next=%2Fhost%2Fbid" className="mt-6 inline-flex bg-[#101810] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white">Sign in to continue</Link></div></main>;
  if(authorization.isLoading)return <main className="min-h-screen bg-[#f5efe3] p-10">Verifying national bidding authority…</main>;
  if(authorization.isError)return <main className="min-h-screen bg-[#f5efe3] p-10">We could not verify your authorisation. Please contact the AFRICA SPECTACLE Secretariat.</main>;
  if(!authorization.data?.length)return <main className="min-h-screen bg-[#f5efe3] px-5 py-20"><div className="mx-auto max-w-3xl border border-[#d8c9a8] bg-white p-8 sm:p-12"><ShieldCheck className="h-9 w-9 text-[#99722c]"/><p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#99722c]">Official national channel</p><h1 className="mt-3 font-serif text-4xl">Bids are received from authorised national offices only.</h1><p className="mt-5 text-sm leading-8 text-[#666456]">AFRICA SPECTACLE accepts hosting proposals from designated senior representatives of a national government, such as a Ministry of Foreign Affairs, Ministry of Tourism, Office of the President or Prime Minister, National Tourism Authority, or formally constituted national host committee.</p><p className="mt-4 text-sm leading-8 text-[#666456]">A personal account or general organisation registration does not confer bidding authority. The Secretariat must first verify and authorise the official representative and institution.</p><Link to="/contact" className="mt-7 inline-flex border border-[#a77d32] px-5 py-3 text-xs font-bold uppercase tracking-wider">Contact the Secretariat</Link></div></main>;
  return <main className="min-h-screen bg-[#f5efe3] px-5 py-12 text-[#1b251b]"><div className="mx-auto max-w-5xl">
    <Link to="/africa-spectacle" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#87672c]"><ArrowLeft className="h-4 w-4"/> AFRICA SPECTACLE</Link>
    <div className="mt-8 border-b border-[#d8c9a8] pb-8"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#99722c]">Official national host candidature</p><h1 className="mt-3 font-serif text-4xl sm:text-5xl">A nation’s invitation to host.</h1><p className="mt-5 max-w-3xl text-sm leading-8 text-[#666456]">This secure channel is available only to representatives pre-authorised by the AFRICA SPECTACLE Secretariat. Submission is confidential and does not constitute host selection or a guarantee of an edition.</p><div className="mt-5 flex flex-wrap gap-2">{authorization.data.map(a=><span key={a.id} className="border border-[#cdbb94] bg-white px-3 py-2 text-xs font-semibold">{a.country_code} · {a.institution_name}</span>)}</div></div>
    {notice&&<p role="status" className="mt-6 border border-green-300 bg-green-50 p-4 text-sm text-green-900">{notice}</p>}{errorMessage&&<p role="alert" className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-900">{errorMessage}</p>}
    <form onSubmit={e=>{e.preventDefault();submitBid.mutate();}} className="mt-8 grid gap-6">
      <section className="grid gap-4 border border-[#d8c9a8] bg-white p-6 sm:grid-cols-2"><h2 className="font-serif text-2xl sm:col-span-2">01 · Proposed national edition</h2>
        <Field label="Country name" value={form.country_name} onChange={v=>setForm({...form,country_name:v})} required/><label className="block text-xs font-bold uppercase tracking-wider">Authorised country<select value={form.country_code} onChange={e=>{const a=authorization.data?.find(item=>item.country_code===e.target.value);setForm({...form,country_code:e.target.value,country_name:form.country_name||'',representative_name:a?.representative_name||'',representative_title:a?.official_title||'',bidding_institution:a?.institution_name||'',institution_type:a?.institution_type||'ministry_foreign_affairs'});}} required className="mt-2 min-h-11 w-full border border-[#d7cfbd] px-3 text-sm"><option value="">Select an authorised country</option>{authorization.data.map(a=><option key={a.id} value={a.country_code}>{a.country_code} · {a.institution_name}</option>)}</select></label>
        <Field label="Proposed host city" value={form.proposed_host_city} onChange={v=>setForm({...form,proposed_host_city:v})} required/><Field label="Host region / area" value={form.proposed_host_region} onChange={v=>setForm({...form,proposed_host_region:v})}/>
        <Field label="Edition year" type="number" value={form.proposed_edition_year} onChange={v=>setForm({...form,proposed_edition_year:v})} required/><label className="block text-xs font-bold uppercase tracking-wider">Edition number<select value={form.proposed_edition_number} onChange={e=>setForm({...form,proposed_edition_number:e.target.value})} className="mt-2 min-h-11 w-full border border-[#d7cfbd] px-3 text-sm"><option value="1">Edition 1</option><option value="2">Edition 2</option></select></label>
        <Field label="Proposed start date" type="date" value={form.proposed_start_date} onChange={v=>setForm({...form,proposed_start_date:v})} required/><Field label="Proposed end date" type="date" value={form.proposed_end_date} onChange={v=>setForm({...form,proposed_end_date:v})} required/>
      </section>
      <section className="grid gap-4 border border-[#d8c9a8] bg-white p-6 sm:grid-cols-2"><h2 className="font-serif text-2xl sm:col-span-2">02 · Sponsoring national institution</h2>
        <Field label="Bidding institution (verified designation)" value={form.bidding_institution} onChange={()=>{}} disabled required/><Field label="Verified institution category" value={form.institution_type.replaceAll("_"," ")} onChange={()=>{}} disabled required/>
        <Field label="Authorised representative name" value={form.representative_name} onChange={()=>{}} disabled required/><Field label="Official title / office" value={form.representative_title} onChange={()=>{}} disabled required/>
        <Field label="Official institutional email" type="email" value={form.official_contact_email} onChange={v=>setForm({...form,official_contact_email:v})} required/><Field label="Official telephone" value={form.official_contact_phone} onChange={v=>setForm({...form,official_contact_phone:v})}/>
        <Field label="Institutional website" value={form.official_website} onChange={v=>setForm({...form,official_website:v})}/><Field label="Representative account" value={user.email??''} onChange={()=>{}} disabled/>
      </section>
      <section className="grid gap-4 border border-[#d8c9a8] bg-white p-6"><h2 className="font-serif text-2xl">03 · National hosting proposition</h2>
        <Area label="National hosting vision" value={form.hosting_vision} onChange={v=>setForm({...form,hosting_vision:v})}/><Area label="Programme and experience proposal" value={form.programme_proposal} onChange={v=>setForm({...form,programme_proposal:v})}/><Area label="Accommodation and visitor capacity" value={form.accommodation_capacity} onChange={v=>setForm({...form,accommodation_capacity:v})}/><Area label="Transport and infrastructure readiness" value={form.transport_infrastructure} onChange={v=>setForm({...form,transport_infrastructure:v})}/><Area label="National security and visitor protection plan" value={form.security_plan_summary} onChange={v=>setForm({...form,security_plan_summary:v})}/><Area label="Conservation, environmental and community safeguards" value={form.conservation_plan_summary} onChange={v=>setForm({...form,conservation_plan_summary:v})}/><Area label="Government endorsement and inter-ministerial coordination" value={form.government_endorsement_summary} onChange={v=>setForm({...form,government_endorsement_summary:v})}/>
        <Field label="Official evidence / endorsement HTTPS URL" type="url" value={form.supporting_evidence_url} onChange={v=>setForm({...form,supporting_evidence_url:v})} required/><label className="block text-xs font-bold uppercase tracking-wider">Confidential supporting documents <span className="font-normal normal-case text-[#777366]">(PDF, DOC, DOCX · 25 MB each)</span><span className="mt-2 flex min-h-12 cursor-pointer items-center gap-3 border border-dashed border-[#b89a5a] bg-[#fbf8f1] px-4 text-sm font-normal"><FileUp className="h-4 w-4 text-[#99722c]"/>Choose official bid documents<input type="file" multiple accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={e=>setSelectedFiles(Array.from(e.target.files??[]))} className="sr-only"/></span>{selectedFiles.length>0&&<span className="mt-2 block text-xs font-normal normal-case text-[#666456]">{selectedFiles.length} document(s) selected: {selectedFiles.map(file=>file.name).join(', ')}</span>}</label>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4"><p className="max-w-2xl text-xs leading-6 text-[#777366]">By submitting, the authorised representative confirms that this is an official national proposal and that the institution is entitled to make this submission.</p><button disabled={submitBid.isPending||!permittedCountries.has(form.country_code.toUpperCase())} className="inline-flex min-h-12 items-center gap-3 bg-[#101810] px-6 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-40">{submitBid.isPending?'Submitting securely':'Submit national bid'} <Send className="h-4 w-4"/></button></div>
    </form>
  </div></main>;
}

function Field({label,value,onChange,type='text',required=false,disabled=false,maxLength}:{label:string;value:string;onChange:(v:string)=>void;type?:string;required?:boolean;disabled?:boolean;maxLength?:number}){return <label className="block text-xs font-bold uppercase tracking-wider">{label}<input type={type} value={value} onChange={e=>onChange(e.target.value)} required={required} disabled={disabled} maxLength={maxLength} className="mt-2 min-h-11 w-full border border-[#d7cfbd] px-3 text-sm font-normal disabled:bg-[#f4f0e8]"/></label>}
function Area({label,value,onChange}:{label:string;value:string;onChange:(v:string)=>void}){return <label className="block text-xs font-bold uppercase tracking-wider">{label}<textarea value={value} onChange={e=>onChange(e.target.value)} required rows={3} className="mt-2 w-full border border-[#d7cfbd] p-3 text-sm font-normal"/></label>}
