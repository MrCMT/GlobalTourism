-- Private document storage for official national hosting bids.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('host-bid-documents','host-bid-documents',false,26214400,array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict(id) do update set public=false,file_size_limit=26214400,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "national bid applicants upload private documents" on storage.objects;
create policy "national bid applicants upload private documents" on storage.objects for insert to authenticated with check(
 bucket_id='host-bid-documents' and (storage.foldername(name))[1]=(select auth.uid())::text
 and exists(select 1 from public.host_country_bids b where b.id=(storage.foldername(name))[2]::uuid and b.submitted_by=(select auth.uid()))
);
drop policy if exists "national bid applicants and admins read private documents" on storage.objects;
create policy "national bid applicants and admins read private documents" on storage.objects for select to authenticated using(
 bucket_id='host-bid-documents' and (
  ((storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.host_country_bids b where b.id=(storage.foldername(name))[2]::uuid and b.submitted_by=(select auth.uid())))
  or (select private.has_role(array['super_admin','platform_steward'],null,null))
 )
);
drop policy if exists "national bid applicants remove own private documents" on storage.objects;
create policy "national bid applicants remove own private documents" on storage.objects for delete to authenticated using(
 bucket_id='host-bid-documents' and (storage.foldername(name))[1]=(select auth.uid())::text
 and exists(select 1 from public.host_country_bids b where b.id=(storage.foldername(name))[2]::uuid and b.submitted_by=(select auth.uid()))
);
