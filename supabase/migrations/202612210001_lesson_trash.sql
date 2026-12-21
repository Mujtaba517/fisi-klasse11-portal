alter table public.lernova_lessons add column deleted_at timestamptz;
alter policy lesson_read on public.lernova_lessons using (
 (select public.lernova_admin()) or (published and deleted_at is null and exists
 (select from public.profiles where id=(select auth.uid()) and approved)));
-- Send only identifiers to the bundled catalog, never the contents of the bin.
create function public.lernova_removed_keys() returns setof text
language sql stable security definer set search_path='' as $$
 select builtin_key from public.lernova_lessons
 where builtin_key is not null and deleted_at is not null and
 exists(select from public.profiles where id=auth.uid() and (approved or role='admin'))
$$;
revoke all on function public.lernova_removed_keys() from public,anon;
grant execute on function public.lernova_removed_keys() to authenticated;
