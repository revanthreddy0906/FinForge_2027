-- Teams have exactly 5 members, leader included (was 2 to 5). Decided 13 Dec 2026.
--
-- Function bodies are otherwise unchanged; "create or replace" keeps their grants and triggers.
-- The payments check is added "not valid": it applies to every new or changed row, but rows from
-- before this rule (staging test data) stay as they are.

create or replace function private.check_team_composition()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_team_id uuid;
  v_count integer;
  v_leader public.team_members%rowtype;
  v_team public.teams%rowtype;
begin
  if tg_table_name = 'teams' then
    v_team_id := new.id;
  elsif tg_op = 'DELETE' then
    v_team_id := old.team_id;
  else
    v_team_id := new.team_id;
  end if;

  select * into v_team from public.teams where id = v_team_id;
  if not found then
    return null; -- team deleted, members cascade
  end if;

  select count(*) into v_count from public.team_members where team_id = v_team_id;
  if v_count <> 5 then
    raise exception 'invalid_team_size'
      using errcode = 'P0001', detail = format('team %s has %s members; must have exactly 5', v_team.reference, v_count);
  end if;

  select * into v_leader from public.team_members where team_id = v_team_id and position = 1;
  if not found or v_leader.email <> v_team.leader_email or v_leader.full_name <> v_team.leader_name then
    raise exception 'invalid_team_leader'
      using errcode = 'P0001', detail = 'member at position 1 must match the team leader';
  end if;

  return null;
end;
$$;

create or replace function public.register_team(payload jsonb)
returns table (team_id uuid, reference text, created boolean)
language plpgsql
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_key uuid;
  v_team_name text := btrim(payload ->> 'team_name');
  v_institution text := btrim(payload ->> 'institution');
  v_phone text := btrim(payload ->> 'leader_phone');
  v_consent text := btrim(payload ->> 'consent_version');
  v_members jsonb := payload -> 'members';
  v_emails text[];
  v_count integer;
  v_max integer;
  v_hold integer;
  v_taken record;
  v_team public.teams%rowtype;
  v_constraint text;
begin
  begin
    v_key := (payload ->> 'idempotency_key')::uuid;
  exception when invalid_text_representation then
    raise exception 'invalid_input' using errcode = 'P0001', detail = 'idempotency_key';
  end;
  if v_key is null then
    raise exception 'invalid_input' using errcode = 'P0001', detail = 'idempotency_key';
  end if;

  -- Serialize registrations: makes the cap and duplicate checks race-free.
  perform pg_advisory_xact_lock(hashtext('finforge.register_team'));

  -- Idempotent replay.
  select * into v_team from public.teams t where t.idempotency_key = v_key;
  if found then
    return query select v_team.id, v_team.reference, false;
    return;
  end if;

  if v_members is null or jsonb_typeof(v_members) <> 'array' then
    raise exception 'invalid_input' using errcode = 'P0001', detail = 'members';
  end if;
  v_count := jsonb_array_length(v_members);
  if v_count <> 5 then
    raise exception 'invalid_team_size' using errcode = 'P0001', detail = format('%s members; must have exactly 5', v_count);
  end if;

  select array_agg(lower(btrim(m ->> 'email'))) into v_emails from jsonb_array_elements(v_members) m;
  if (select count(distinct e) from unnest(v_emails) e) <> v_count then
    raise exception 'duplicate_member_email' using errcode = 'P0001';
  end if;

  perform private.release_expired_holds(v_team_name, v_emails);

  select s.max_teams, s.payment_hold_minutes into v_max, v_hold from private.event_settings s where s.id;
  if v_max is not null and (
    select count(*) from public.teams t
    where t.status = 'registered'
      and (t.payment_state <> 'pending' or t.created_at >= now() - make_interval(mins => v_hold))
  ) >= v_max then
    raise exception 'event_full' using errcode = 'P0001';
  end if;

  select t.payment_state into v_taken from public.teams t where lower(t.team_name) = lower(v_team_name);
  if found then
    if v_taken.payment_state = 'pending' then
      raise exception 'team_name_held' using errcode = 'P0001';
    end if;
    raise exception 'team_name_taken' using errcode = 'P0001';
  end if;

  select tm.email, t.payment_state into v_taken
  from public.team_members tm
  join public.teams t on t.id = tm.team_id
  where tm.email = any (v_emails)
  limit 1;
  if found then
    if v_taken.payment_state = 'pending' then
      raise exception 'email_held' using errcode = 'P0001', detail = v_taken.email;
    end if;
    raise exception 'email_taken' using errcode = 'P0001', detail = v_taken.email;
  end if;

  begin
    insert into public.teams (team_name, institution, leader_name, leader_email, leader_phone, idempotency_key, consent_version)
    values (
      v_team_name,
      v_institution,
      btrim(v_members -> 0 ->> 'full_name'),
      lower(btrim(v_members -> 0 ->> 'email')),
      v_phone,
      v_key,
      v_consent
    )
    returning * into v_team;

    insert into public.team_members (team_id, position, full_name, email)
    select v_team.id, m.ord::smallint, btrim(m.value ->> 'full_name'), lower(btrim(m.value ->> 'email'))
    from jsonb_array_elements(v_members) with ordinality as m (value, ord);
  exception
    when unique_violation then
      get stacked diagnostics v_constraint = constraint_name;
      if v_constraint = 'teams_team_name_ci_key' then
        raise exception 'team_name_taken' using errcode = 'P0001';
      elsif v_constraint = 'teams_idempotency_key_key' then
        raise exception 'invalid_input' using errcode = 'P0001', detail = 'idempotency_key';
      else
        raise exception 'email_taken' using errcode = 'P0001';
      end if;
    when check_violation or not_null_violation then
      get stacked diagnostics v_constraint = constraint_name;
      raise exception 'invalid_input' using errcode = 'P0001', detail = coalesce(nullif(v_constraint, ''), 'missing field');
  end;

  return query select v_team.id, v_team.reference, true;
end;
$$;

alter table public.payments
  drop constraint payments_member_count_range,
  add constraint payments_member_count_range check (member_count = 5) not valid;

comment on table public.team_members is 'Members of each team, exactly 5 per team, leader at position 1.';
