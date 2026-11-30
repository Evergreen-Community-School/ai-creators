-- Stable website address per student: view.html?s=<username> always opens their latest saved website.
-- Run once in Supabase > SQL Editor.
create or replace function public.ailab_site_path(p_user text) returns text
language sql security definer set search_path = public stable as $$
  select f.path from ailab_files f join ailab_students s on s.id = f.student_id
  where s.username = lower(trim(p_user)) and f.slot = 'site'
  order by f.created_at desc limit 1;
$$;
grant execute on function public.ailab_site_path(text) to anon, authenticated;
