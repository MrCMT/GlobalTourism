-- Expand THE WORLD CHOOSES into a region-aware, evidence-backed destination programme.
create table public.africa_regions (
  code text primary key check (code in ('north','west','central','east','southern')),
  name text not null unique,
  display_order smallint not null unique,
  created_at timestamptz not null default now()
);
alter table public.africa_regions enable row level security;
grant select on public.africa_regions to anon, authenticated;
create policy "public can read African geographic regions" on public.africa_regions for select to anon, authenticated using (true);
insert into public.africa_regions(code,name,display_order) values
 ('north','North Africa',1),('west','West Africa',2),('central','Central Africa',3),('east','East Africa',4),('southern','Southern Africa',5)
on conflict (code) do update set name=excluded.name,display_order=excluded.display_order;

alter table public.destination_vote_options
 add column region_code text references public.africa_regions(code),
 add column candidate_status text not null default 'proposed' check (candidate_status in ('proposed','under_review','approved','rejected','withdrawn')),
 add column host_interest_status text not null default 'unknown' check (host_interest_status in ('unknown','not_contacted','exploratory','in_discussion','expressed_interest','declined')),
 add column local_consent_status text not null default 'not_assessed' check (local_consent_status in ('not_assessed','consultation_planned','consultation_in_progress','support_documented','concerns_recorded','not_supported')),
 add column readiness_status text not null default 'not_assessed' check (readiness_status in ('not_assessed','assessment_pending','assessment_in_progress','conditional','ready','not_ready')),
 add column selection_rationale text,
 add column experience_themes text[] not null default '{}',
 add column evidence_summary text,
 add column last_verified_at timestamptz,
 add column verification_due_at timestamptz;
create index destination_vote_options_region_idx on public.destination_vote_options(campaign_id,region_code,display_order);

create table public.destination_vote_evidence (
 id uuid primary key default gen_random_uuid(),
 option_id uuid not null references public.destination_vote_options(id) on delete cascade,
 source_type text not null check (source_type in ('unesco','national_tourism','government','conservation','research','other')),
 publisher text not null check (char_length(btrim(publisher)) between 2 and 180),
 source_title text not null check (char_length(btrim(source_title)) between 2 and 240),
 source_url text not null check (source_url ~ '^https://'),
 evidence_note text not null,
 source_published_at date,
 checked_at timestamptz not null default now(),
 is_primary boolean not null default false,
 created_at timestamptz not null default now(),
 unique(option_id,source_url)
);
create index destination_vote_evidence_option_idx on public.destination_vote_evidence(option_id,is_primary desc);
alter table public.destination_vote_evidence enable row level security;
grant select on public.destination_vote_evidence to anon, authenticated;
create policy "public can read evidence for published destination candidates" on public.destination_vote_evidence for select to anon, authenticated
using (exists (select 1 from public.destination_vote_options o join public.destination_vote_campaigns c on c.id=o.campaign_id where o.id=option_id and o.is_public=true and o.is_active=true and c.is_public=true));
create policy "platform stewards manage destination evidence" on public.destination_vote_evidence for all to authenticated
using (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid))
with check (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));

-- Ten first-edition candidate proposals: two in each of Africa's five regions.
-- They remain private and under review until evidence, local consultation and readiness are approved.
with campaign as (select id from public.destination_vote_campaigns where slug='next-africa-destination'),
candidates(country_code,country_name,destination_name,region_name,region_code,description,display_order,selection_rationale,experience_themes,evidence_summary,source_name,source_url) as (
 values
 ('MA','Morocco','Marrakesh and the Atlas Gateway','North Africa','north','A journey through the historic medina of Marrakesh and nearby Atlas landscapes. The UNESCO-listed medina is the documented cultural anchor; wider itinerary and local access require verification.',1,'Pairs a historic urban centre with mountain landscapes and living cultural experiences.','{heritage,architecture,mountain,culture,food}','UNESCO recognises the Medina of Marrakesh as a World Heritage property; this does not certify current visitor access or host readiness.','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/331/'),
 ('EG','Egypt','The Nile Valley and Ancient Thebes','North Africa','north','A cultural journey linking the monumental heritage of Ancient Thebes with the wider Nile Valley story. Thebes and its necropolis are inscribed on UNESCO’s World Heritage List.',2,'A distinctive ancient-history narrative and connected river-valley destination concept.','{heritage,archaeology,river,culture,history}','UNESCO lists Ancient Thebes with its Necropolis as an Egyptian World Heritage property; current access and event feasibility remain unassessed.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/eg'),
 ('GH','Ghana','Cape Coast, Elmina and Kakum','West Africa','west','A coastal and forest journey connecting Ghana’s historic forts and castles with Kakum National Park. Ghana Tourism Authority reports site visitation at Kakum and Cape Coast Castle; UNESCO recognises Ghana’s forts and castles.',3,'Combines documented heritage with forest nature experiences and national tourism reporting.','{heritage,history,forest,nature,community}','UNESCO lists Ghana’s Forts and Castles; Ghana Tourism Authority’s 2025 report includes site visitation figures. This is not a host invitation.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/gh'),
 ('SN','Senegal','Dakar, Gorée Island and the Saloum Delta','West Africa','west','A journey connecting Dakar with the historic Island of Gorée and the cultural and ecological landscapes of the Saloum Delta. Both are recognised by UNESCO.',4,'Connects a significant memory site with coastal and delta landscapes.','{heritage,memory,culture,coast,wetlands,nature}','UNESCO documents Gorée Island and the Saloum Delta as Senegalese World Heritage properties; interpretation should be community-led and historically responsible.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/sn'),
 ('GA','Gabon','Ivindo National Park and the Ogooué Forests','Central Africa','central','A rainforest and river expedition concept anchored by Ivindo National Park, recognised by UNESCO for its natural values. Access, visitor capacity and community benefit arrangements require assessment.',5,'Brings Central Africa’s rainforest biodiversity and river landscapes into the continental conversation.','{rainforest,biodiversity,river,conservation,adventure}','UNESCO lists Ivindo National Park as a natural World Heritage property in Gabon; this does not establish current access or operational readiness.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/ga'),
 ('CM','Cameroon','Dja Faunal Reserve and the Congo Basin','Central Africa','central','A forest destination concept centred on Dja Faunal Reserve and the wider Congo Basin. UNESCO identifies Dja as a natural World Heritage property; conservation safeguards and community participation would be central.',6,'Represents Congo Basin forest ecosystems and biodiversity.','{rainforest,biodiversity,conservation,wildlife,community}','UNESCO lists Dja Faunal Reserve as a natural World Heritage property in Cameroon; conservation status and visitor feasibility require specialist review.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/cm'),
 ('ET','Ethiopia','Lalibela and the Northern Highlands','East Africa','east','A highland cultural journey anchored by the rock-hewn churches of Lalibela, with wider highland landscapes and living heritage experiences subject to current access and local consultation.',7,'Adds a distinctive highland cultural and architectural experience.','{heritage,architecture,highlands,faith,culture}','UNESCO lists the Rock-Hewn Churches of Lalibela among Ethiopia’s World Heritage properties; current travel conditions and local consent require separate checks.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/et'),
 ('UG','Uganda','Bwindi Impenetrable Forest and the Albertine Rift','East Africa','east','A nature and conservation destination centred on Bwindi Impenetrable National Park, with wildlife experiences subject to conservation rules, permits and community safeguards.',8,'Highlights montane rainforest biodiversity and conservation-led visitor experiences.','{rainforest,biodiversity,conservation,wildlife,community}','UNESCO lists Bwindi Impenetrable National Park as a natural World Heritage property in Uganda; permit conditions and capacity need current verification.','UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/ug'),
 ('NA','Namibia','The Namib Sand Sea and Sossusvlei','Southern Africa','southern','A desert landscape journey through the Namib Sand Sea and dune environments of the Namib-Naukluft region. UNESCO describes this as a distinctive coastal desert ecosystem shaped by fog.',9,'Offers a distinctive desert ecology and landscape narrative beyond savannah and forest destinations.','{desert,landscape,geology,photography,conservation}','UNESCO describes the Namib Sand Sea as a coastal desert with extensive fog-influenced dune fields; visitor access and capacity remain to be assessed.','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/1430/'),
 ('BW','Botswana','The Okavango Delta','Southern Africa','southern','A water-and-wilderness journey through the Okavango Delta, an inland delta whose seasonal flood pulse shapes ecosystems and wildlife. Visitor impact and community-led tourism safeguards are essential.',10,'Represents a globally significant inland wetland system and distinctive seasonal water story.','{wetlands,wildlife,biodiversity,water,conservation}','UNESCO describes the Okavango Delta as an inland delta with seasonal flooding and important biodiversity; this is not a readiness certification.','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/1432/')
)
insert into public.destination_vote_options(campaign_id,country_code,country_name,destination_name,region_name,region_code,description,display_order,selection_rationale,experience_themes,evidence_summary,source_name,source_url,candidate_status,host_interest_status,local_consent_status,readiness_status,is_active,is_public,last_verified_at,verification_due_at)
select c.id,x.country_code,x.country_name,x.destination_name,x.region_name,x.region_code,x.description,x.display_order,x.selection_rationale,x.experience_themes::text[],x.evidence_summary,x.source_name,x.source_url,'under_review','unknown','not_assessed','not_assessed',true,false,now(),now()+interval '90 days'
from candidates x cross join campaign c
on conflict(campaign_id,country_code,destination_name) do update set
 region_code=excluded.region_code,region_name=excluded.region_name,description=excluded.description,
 selection_rationale=excluded.selection_rationale,experience_themes=excluded.experience_themes,
 evidence_summary=excluded.evidence_summary,source_name=excluded.source_name,source_url=excluded.source_url,
 last_verified_at=excluded.last_verified_at,verification_due_at=excluded.verification_due_at,updated_at=now()
where public.destination_vote_options.vote_count=0;

insert into public.destination_vote_evidence(option_id,source_type,publisher,source_title,source_url,evidence_note,is_primary)
select o.id,'unesco','UNESCO World Heritage Centre',o.source_name,o.source_url,o.evidence_summary,true
from public.destination_vote_options o join public.destination_vote_campaigns c on c.id=o.campaign_id
where c.slug='next-africa-destination'
on conflict(option_id,source_url) do update set evidence_note=excluded.evidence_note,checked_at=now();
insert into public.destination_vote_evidence(option_id,source_type,publisher,source_title,source_url,evidence_note,is_primary)
select o.id,'national_tourism','Ghana Tourism Authority','Ghana Tourism Report 2025','https://ghana.travel/wp-content/uploads/2026/06/GHANA-TOURISM-REPORT-2025.-RME-EDITED.pdf','The report publishes 2025 site visitation figures for Kakum National Park and Cape Coast Castle; this is historical visitation evidence, not a forecast.',false
from public.destination_vote_options o join public.destination_vote_campaigns c on c.id=o.campaign_id
where c.slug='next-africa-destination' and o.country_code='GH'
on conflict(option_id,source_url) do update set evidence_note=excluded.evidence_note,checked_at=now();

comment on table public.africa_regions is 'Controlled geographic regions used for balanced representation across Africa.';
comment on table public.destination_vote_evidence is 'Evidence references supporting destination candidate facts.';
comment on column public.destination_vote_options.candidate_status is 'Editorial review state; distinct from public visibility and host consent.';
comment on column public.destination_vote_options.host_interest_status is 'Host engagement status; never infer agreement from a public vote.';
comment on column public.destination_vote_options.local_consent_status is 'Local consultation and consent state; must be evidenced before host selection.';
comment on column public.destination_vote_options.readiness_status is 'Operational readiness assessment state, separate from public preference.';
