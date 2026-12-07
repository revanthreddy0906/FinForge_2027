-- Make the keep-alive ping real database activity.
-- On 7 Dec 2026 Supabase warned that the staging project was about to be paused for inactivity,
-- although the keep-alive workflow had called public.keepalive() successfully every run since
-- 29 Nov. That function only ran `select true` in a read-only transaction, which Supabase's
-- inactivity check does not reliably count ("too little database activity over a week").
-- Each ping now also writes one timestamp to a single-row heartbeat table.
--
-- The table lives in its own schema, which PostgREST does not expose, so anon can reach it only
-- through public.keepalive(). anon gets the bare minimum: the one row (id = 1), and only the
-- beat_at column can change. The function stays security invoker. At most one write per minute,
-- however often it is called.

create schema keepalive;
revoke all on schema keepalive from public;
grant usage on schema keepalive to anon;

create table keepalive.heartbeat (
  id smallint primary key default 1 check (id = 1),
  beat_at timestamptz not null default now()
);

alter table keepalive.heartbeat enable row level security;
revoke all on table keepalive.heartbeat from public, anon, authenticated;
grant select (id, beat_at), insert (id), update (beat_at) on table keepalive.heartbeat to anon;

create policy heartbeat_anon_select on keepalive.heartbeat
  for select to anon using (id = 1);
create policy heartbeat_anon_insert on keepalive.heartbeat
  for insert to anon with check (id = 1);
create policy heartbeat_anon_update on keepalive.heartbeat
  for update to anon using (id = 1) with check (id = 1);

create or replace function public.keepalive()
returns boolean
language sql
volatile
security invoker
set search_path = ''
as $$
  insert into keepalive.heartbeat as h (id) values (1)
  on conflict (id) do update set beat_at = now()
  where h.beat_at < now() - interval '1 minute';

  select true;
$$;

revoke all on function public.keepalive() from public, anon, authenticated;
grant execute on function public.keepalive() to anon;
