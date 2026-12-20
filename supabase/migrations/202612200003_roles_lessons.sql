create function public.lernova_set_role(target uuid, expected text, new_role text, handle text)
returns text language plpgsql security definer set search_path='' as $$
declare subject public.profiles%rowtype;
begin
 if auth.uid() is null or target=auth.uid() or not public.lernova_admin() then raise insufficient_privilege; end if;
 perform pg_catalog.pg_advisory_xact_lock(341580872);
 if not public.lernova_admin() or new_role is null or new_role not in ('student','teacher','admin') then raise insufficient_privilege;end if;
 select * into subject from public.profiles where id=target for update;
 if not found or subject.username is distinct from handle or subject.role is distinct from expected then raise exception 'stale_account';end if;
 if new_role='admin' and (not subject.approved or not exists(select from auth.users where id=target and email_confirmed_at is not null and deleted_at is null)) then raise exception 'approval_required';end if;
 update public.profiles set role=new_role where id=target;
 return new_role;
end $$;
revoke all on function public.lernova_set_role(uuid,text,text,text) from public,anon;
grant execute on function public.lernova_set_role(uuid,text,text,text) to authenticated;

create table public.lernova_lessons(
 id uuid primary key default gen_random_uuid(),
 grade smallint not null, course text not null,
 parent_key text not null default '' check(length(parent_key)<=160),
 title text not null check(length(trim(title)) between 1 and 180),
 body text not null default '' check(length(body)<=100000),
 media text[] not null default '{}' check(cardinality(media)<=12),
 published boolean not null default false,
 created_at timestamptz not null default now(),
 check(length(trim(body))>0 or cardinality(media)>0),
 check((grade=10 and course in ('k10-aeup','k10-bgwp','k10-fuit','k10-ittechnik','k10-projekt','k10-pug'))
 or (grade=11 and course in ('aeup','bgwp','fachpraxis','it-systeme','it-technik','pug','ihk-methoden'))
 or (grade=12 and course in ('k12-server','k12-security','k12-projekt')))
);
create index lernova_course_time on public.lernova_lessons(course,created_at desc);
alter table public.lernova_lessons enable row level security;
revoke all on public.lernova_lessons from public,anon,authenticated;
grant select,insert,update on public.lernova_lessons to authenticated;
create policy lesson_read on public.lernova_lessons for select to authenticated using (
 (select public.lernova_admin()) or (published and exists(select from public.profiles where id=(select auth.uid()) and approved)));
create policy lesson_add on public.lernova_lessons for insert to authenticated with check ((select public.lernova_admin()));
create policy lesson_change on public.lernova_lessons for update to authenticated using ((select public.lernova_admin())) with check ((select public.lernova_admin()));
create policy lesson_media_read on storage.objects for select to authenticated using (
 bucket_id='lernova-media' and ((select public.lernova_admin()) or exists(
 select from public.lernova_lessons l where l.published and storage.objects.name=any(l.media))));
create policy lesson_media_add on storage.objects for insert to authenticated with check (
 bucket_id='lernova-media' and (select public.lernova_admin()) and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}[.](jpg|png|webp|gif|mp4|webm|mov)$');
create policy lesson_media_cleanup on storage.objects for delete to authenticated using (
 bucket_id='lernova-media' and (select public.lernova_admin()) and not exists(
 select from public.lernova_lessons l where storage.objects.name=any(l.media)));
