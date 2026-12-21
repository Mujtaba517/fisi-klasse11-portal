-- A built-in lesson keeps its catalog key and the original source. Null keys
-- are the independent lessons and attachments made in the subject editor.
alter table public.lernova_lessons
 add column builtin_key text unique,
 add column revision uuid not null default gen_random_uuid(),
 add constraint builtin_identity check (builtin_key is null or
  (builtin_key ~ '^[a-z0-9-]+/[a-z0-9-]+$' and split_part(builtin_key,'/',1)=course
   and parent_key='' and published));
