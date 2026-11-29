-- Keep-alive ping for the scheduled GitHub Actions workflow (.github/workflows/keepalive.yml).
-- Supabase free projects pause after a week without activity. The workflow calls this function
-- through PostgREST with the publishable key every two days. It reads no table, writes nothing
-- and returns only a constant, so anon can call it without seeing any data.
create function public.keepalive()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select true;
$$;

revoke all on function public.keepalive() from public, anon, authenticated;
grant execute on function public.keepalive() to anon;
