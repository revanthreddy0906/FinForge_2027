-- Crack the vault (docs/adr/0006-crack-the-vault.md).
--
-- Visitors flag the payments they think belong to a scam. The answer key and the vault digits live
-- only here: this repository is public, so they are never committed. Seed them by hand (see the ADR).
--
-- Access model: the website's server calls the two functions below with the service role. Nobody
-- can read or write these tables through the API. No personal data is stored: a player is a
-- random id made in the browser.

create table private.vault_cases (
  case_no smallint primary key,
  is_open boolean not null default false,
  payment_count smallint not null default 12,
  scam_payments smallint[] not null,
  digit smallint not null,
  debrief text not null,
  constraint vault_cases_number_range check (case_no between 1 and 9),
  constraint vault_cases_digit_range check (digit between 0 and 9),
  constraint vault_cases_payment_count check (payment_count between 1 and 30),
  constraint vault_cases_has_answer check (cardinality(scam_payments) between 1 and payment_count),
  constraint vault_cases_debrief_length check (char_length(debrief) between 1 and 1000)
);
comment on table private.vault_cases is 'Answer key and vault digit per case. Never expose; seeded by hand, never committed.';

create table private.vault_solves (
  player_id uuid not null,
  case_no smallint not null references private.vault_cases (case_no) on delete cascade,
  college_id text,
  solved_at timestamptz not null default now(),
  primary key (player_id, case_no),
  constraint vault_solves_college_format check (college_id ~ '^[a-z0-9-]{2,40}$')
);
create index vault_solves_case_idx on private.vault_solves (case_no);
create index vault_solves_college_idx on private.vault_solves (college_id) where college_id is not null;
comment on table private.vault_solves is 'One row per player and solved case. player_id is a random browser id, not a person.';

alter table private.vault_cases enable row level security;
alter table private.vault_solves enable row level security;
revoke all on private.vault_cases, private.vault_solves from public, anon, authenticated;
create policy "No API access to vault cases"
  on private.vault_cases as restrictive for all to anon, authenticated
  using (false) with check (false);
create policy "No API access to vault solves"
  on private.vault_solves as restrictive for all to anon, authenticated
  using (false) with check (false);

-- ---------------------------------------------------------------------------
-- check_vault_case: compares the flags with the answer key. Only an exact match cracks the case,
-- and only then are the digit and debrief returned. Solving again is harmless; a college given
-- later fills in an empty one but never replaces it. Service role only.
-- Errors (P0001): invalid_flags, case_locked (also for a case that doesn't exist).
-- ---------------------------------------------------------------------------
create function public.check_vault_case(
  p_player uuid,
  p_case smallint,
  p_flagged smallint[],
  p_college text
)
returns table (cracked boolean, caught integer, scams integer, blocked integer, digit smallint, debrief text)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_case private.vault_cases%rowtype;
  v_caught integer;
  v_blocked integer;
  v_scams integer;
begin
  select * into v_case from private.vault_cases c where c.case_no = p_case and c.is_open;
  if not found then
    raise exception 'case_locked' using errcode = 'P0001';
  end if;

  if p_player is null or p_flagged is null or cardinality(p_flagged) > v_case.payment_count
     or exists (select 1 from unnest(p_flagged) f where f is null or f not between 1 and v_case.payment_count)
     or (select count(*) <> count(distinct f) from unnest(p_flagged) f) then
    raise exception 'invalid_flags' using errcode = 'P0001';
  end if;

  select count(*) filter (where f = any (v_case.scam_payments)),
         count(*) filter (where f <> all (v_case.scam_payments))
    into v_caught, v_blocked
    from unnest(p_flagged) f;
  v_scams := cardinality(v_case.scam_payments);

  if v_caught < v_scams or v_blocked > 0 then
    return query select false, v_caught, v_scams, v_blocked, null::smallint, null::text;
    return;
  end if;

  insert into private.vault_solves as s (player_id, case_no, college_id)
  values (p_player, p_case, p_college)
  on conflict (player_id, case_no) do update
    set college_id = excluded.college_id
    where s.college_id is null and excluded.college_id is not null;

  return query select true, v_caught, v_scams, v_blocked, v_case.digit, v_case.debrief;
end;
$$;
revoke all on function public.check_vault_case(uuid, smallint, smallint[], text) from public, anon, authenticated;
grant execute on function public.check_vault_case(uuid, smallint, smallint[], text) to service_role;

-- ---------------------------------------------------------------------------
-- vault_board: colleges by cases solved; ties go to the college that got there first.
-- Service role only; the website caches it.
-- ---------------------------------------------------------------------------
create function public.vault_board()
returns table (college_id text, solved integer, investigators integer)
language sql
stable
security definer
set search_path = ''
as $$
  select s.college_id, count(*)::integer, count(distinct s.player_id)::integer
  from private.vault_solves s
  where s.college_id is not null
  group by s.college_id
  order by count(*) desc, max(s.solved_at), s.college_id
  limit 50;
$$;
revoke all on function public.vault_board() from public, anon, authenticated;
grant execute on function public.vault_board() to service_role;
