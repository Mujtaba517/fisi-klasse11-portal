-- Requires the existing Lernova auth.users -> profiles signup trigger.
-- Check current role assignments and resolve duplicate usernames before deploying.
grant select(id,role,approved,username) on public.profiles to service_role;
create unique index if not exists lernova_username_ci on public.profiles(lower(username));
alter table public.profiles enable row level security;
revoke insert, update, delete, truncate on public.profiles from public, anon, authenticated;
revoke update(role, approved, username, id) on public.profiles from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant update(first_name,last_name,student_id,avatar_color,avatar_icon,avatar_url) on public.profiles to authenticated;

create or replace function public.lernova_admin() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists (select 1 from public.profiles where id=auth.uid() and role='admin')
$$;
revoke all on function public.lernova_admin() from public, anon;
grant execute on function public.lernova_admin() to authenticated;
create policy lernova_read on public.profiles for select to authenticated
 using (id=auth.uid() or public.lernova_admin());
create policy lernova_scope on public.profiles as restrictive for select to authenticated
 using (id=auth.uid() or public.lernova_admin());
create policy lernova_edit on public.profiles as restrictive for update to authenticated
 using (id=auth.uid() and (approved or role='admin')) with check (id=auth.uid());
create policy lernova_own on public.profiles for update to authenticated
 using (id=auth.uid()) with check (id=auth.uid());
alter table public.progress enable row level security;
create policy lernova_progress_active on public.progress as restrictive for all to authenticated
 using (user_id=auth.uid() and exists(select from public.profiles where id=auth.uid() and (approved or role='admin')))
 with check (user_id=auth.uid() and exists(select from public.profiles where id=auth.uid() and (approved or role='admin')));

-- Only server-side Auth Admin can set app_metadata. Never trust signup user_metadata for privileges.
create or replace function public.lernova_initial_access() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
 new.role := 'student';
 new.approved := exists(select from auth.users u where u.id=new.id
   and u.raw_app_meta_data->>'lernova_provisioned'='true');
 return new;
end $$;
revoke all on function public.lernova_initial_access() from public,anon,authenticated;
create trigger lernova_initial_access before insert on public.profiles
 for each row execute function public.lernova_initial_access();

create or replace function public.lernova_approve(target uuid, enabled boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
 if not public.lernova_admin() or target=auth.uid() or enabled is null then
   raise insufficient_privilege;
 end if;
 update public.profiles set approved=enabled where id=target and role in ('student','teacher');
 if not found then raise exception 'unknown student'; end if;
 return enabled;
end $$;
revoke all on function public.lernova_approve(uuid,boolean) from public,anon;
grant execute on function public.lernova_approve(uuid,boolean) to authenticated;

-- Private lookup for the Edge Function only. Never return addresses to anonymous clients.
create or replace function public.lernova_identity(handle text) returns text
language sql stable security definer set search_path = '' as $$
 select u.email::text from public.profiles p join auth.users u on u.id=p.id
 where lower(p.username)=lower(handle) and u.deleted_at is null
$$;
revoke all on function public.lernova_identity(text) from public,anon,authenticated;
grant execute on function public.lernova_identity(text) to service_role;

