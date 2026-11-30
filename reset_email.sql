-- Teacher password reset by email (run once in Supabase > SQL Editor)
-- Also set Authentication > URL Configuration > Site URL to the app address, e.g. https://rachelle-football.github.io/evergreen-tv-course/
alter table public.ailab_teachers add column if not exists email text;

create or replace function public.ailab_set_teacher_email(p_token uuid, p_email text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if ailab_teacher_id(p_token) is null then raise exception 'not_teacher'; end if;
  if p_email is null or p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'bad_email'; end if;
  update ailab_teachers set email = lower(trim(p_email)) where id = ailab_teacher_id(p_token);
  return true;
end $$;

create or replace function public.ailab_reset_teacher_password(p_pass text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
declare v_email text;
begin
  v_email := lower(coalesce(auth.jwt() ->> 'email', ''));
  if v_email = '' then raise exception 'not_allowed'; end if;
  if length(p_pass) < 6 then raise exception 'too_short'; end if;
  update ailab_teachers set pass_hash = crypt(p_pass, gen_salt('bf')) where email = v_email;
  if not found then raise exception 'no_teacher_email'; end if;
  delete from ailab_sessions where kind = 'teacher';
  return true;
end $$;

revoke all on function public.ailab_set_teacher_email(uuid,text), public.ailab_reset_teacher_password(text) from public, anon, authenticated;
grant execute on function public.ailab_set_teacher_email(uuid,text) to anon, authenticated;
grant execute on function public.ailab_reset_teacher_password(text) to authenticated;
