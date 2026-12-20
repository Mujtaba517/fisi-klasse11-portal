alter table public.lernova_lessons
 add column translations jsonb not null default '{}' check(jsonb_typeof(translations)='object' and octet_length(translations::text)<=2000000),
 add column position double precision not null default 0 check(position between -1000000 and 1000000);

-- Keep profile edits and role changes in one transaction. Other admins can only be demoted.
create function public.lernova_save_profile(target uuid, fields jsonb, expected text, handle text)
returns boolean language plpgsql security definer set search_path='' as $$
declare desired text:=fields->>'role';
begin
 if auth.uid() is null or target=auth.uid() or not public.lernova_admin() then raise insufficient_privilege; end if;
 perform pg_catalog.pg_advisory_xact_lock(341580872);
 if expected='admin' then
  if desired not in ('student','teacher') then raise insufficient_privilege;end if;
  perform public.lernova_set_role(target,expected,desired,handle);
 else
  if not exists(select from public.profiles p where p.id=target and p.username=handle and p.role=expected for update) then raise exception 'stale_account';end if;
  if desired='admin' then
   perform public.lernova_edit_student(target,fields||jsonb_build_object('role',expected));
   perform public.lernova_set_role(target,expected,desired,fields->>'username');
  else
   perform public.lernova_edit_student(target,fields);
  end if;
 end if;
 return true;
end $$;
revoke all on function public.lernova_save_profile(uuid,jsonb,text,text) from public,anon;
grant execute on function public.lernova_save_profile(uuid,jsonb,text,text) to authenticated;
