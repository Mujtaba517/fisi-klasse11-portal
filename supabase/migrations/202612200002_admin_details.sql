create or replace function public.lernova_details(target uuid) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if not public.lernova_admin() then raise insufficient_privilege; end if;
 return (select jsonb_build_object('id',p.id,'username',p.username,'first_name',p.first_name,
 'last_name',p.last_name,'student_id',p.student_id,'role',p.role,'approved',p.approved,
 'avatar_color',p.avatar_color,'avatar_icon',p.avatar_icon,'avatar_url',p.avatar_url,
 'created_at',p.created_at,'last_login',u.last_sign_in_at,
 'email',case when u.email ilike '%@accounts.invalid' then '' else u.email end,
 'confirmed',u.email_confirmed_at is not null)
 from public.profiles p join auth.users u on u.id=p.id where p.id=target);
end $$;
create or replace function public.lernova_edit_student(target uuid, fields jsonb) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if not public.lernova_admin() or target=auth.uid() then raise insufficient_privilege; end if;
 if not coalesce((fields->>'username') ~ '^[A-Za-z0-9._-]{3,30}$'
  and fields->>'role' in ('teacher','student')
  and length(fields->>'first_name')<=100 and length(fields->>'last_name')<=100
  and length(fields->>'student_id')<=64 and length(fields->>'avatar_icon')<=12
  and fields->>'avatar_color' in ('lime','sun','coral','sky','lilac','mint'),false)
 then raise exception 'invalid fields'; end if;
 if fields ? 'avatar_url' and not coalesce(length(fields->>'avatar_url')<=120000 and
 ((fields->>'avatar_url')='' or fields->>'avatar_url' ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$'),false)
 then raise exception 'invalid photo'; end if;
 update public.profiles set username=fields->>'username',first_name=fields->>'first_name',
 last_name=fields->>'last_name',student_id=fields->>'student_id',role=fields->>'role',
 avatar_icon=fields->>'avatar_icon',avatar_color=fields->>'avatar_color',
 avatar_url=coalesce(fields->>'avatar_url',avatar_url)
 where id=target and role in ('teacher','student');
 if not found then raise exception 'unknown student'; end if;
 return true;
end $$;
revoke all on function public.lernova_details(uuid),public.lernova_edit_student(uuid,jsonb) from public,anon;
grant execute on function public.lernova_details(uuid),public.lernova_edit_student(uuid,jsonb) to authenticated;
