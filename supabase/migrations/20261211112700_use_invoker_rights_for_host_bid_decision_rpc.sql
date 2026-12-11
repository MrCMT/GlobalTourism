-- Use caller privileges for the host-bid decision RPC; RLS remains authoritative.
create or replace function public.decide_host_country_bid(p_bid_id uuid,p_new_status text,p_note text default null)
returns uuid language plpgsql security invoker set search_path=''
as $$
declare v_previous_status text; v_actor uuid:=auth.uid();
begin
 if v_actor is null or not private.has_role(array['super_admin','platform_steward'],null,null) then raise exception 'Only authorised AFRICA SPECTACLE platform administrators may decide national host bids.'; end if;
 if p_new_status not in ('under_review','clarification_requested','accepted_for_public_vote','deferred','rejected','withdrawn') then raise exception 'Unsupported host bid decision status.'; end if;
 select status into v_previous_status from public.host_country_bids where id=p_bid_id for update;
 if v_previous_status is null then raise exception 'Host bid not found.'; end if;
 update public.host_country_bids set status=p_new_status,decision_note=p_note,reviewed_by=v_actor,reviewed_at=now(),updated_at=now() where id=p_bid_id;
 insert into public.host_country_bid_decisions(bid_id,previous_status,new_status,decision_note,decided_by) values(p_bid_id,v_previous_status,p_new_status,p_note,v_actor);
 return p_bid_id;
end; $$;
revoke all on function public.decide_host_country_bid(uuid,text,text) from public,anon;
grant execute on function public.decide_host_country_bid(uuid,text,text) to authenticated;
