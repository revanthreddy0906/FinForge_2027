-- Crack-the-vault rules test (migration 20261226090000). Run on STAGING via the SQL editor or
-- execute_sql. It ends with an exception on purpose, so nothing is kept. Every line should be "ok".

create function pg_temp.check(ok boolean, label text) returns text language sql as $f$
  select case when ok then 'ok   ' else 'FAIL ' end || label || chr(10);
$f$;
create function pg_temp.expect_err(label text, sqltxt text, want text) returns text language plpgsql as $f$
begin
  execute sqltxt;
  return 'FAIL ' || label || ': no error' || chr(10);
exception when others then
  if sqlerrm = want or sqlstate = want then return 'ok   ' || label || chr(10);
  else return 'FAIL ' || label || ': got ' || sqlstate || ' ' || sqlerrm || chr(10); end if;
end $f$;

do $test$
declare
  out text := '';
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  r record;
begin
  delete from private.vault_solves;
  delete from private.vault_cases;
  insert into private.vault_cases (case_no, is_open, scam_payments, digit, debrief)
  values (1, true, array[2, 5]::smallint[], 7, 'test debrief'), (2, false, array[1]::smallint[], 3, 'locked');

  set local role service_role;
  select * into r from public.check_vault_case(a, 1::smallint, array[2]::smallint[], 'cbit');
  out := out || pg_temp.check(not r.cracked and r.caught = 1 and r.scams = 2 and r.blocked = 0, 'a partial answer reports progress');
  out := out || pg_temp.check(r.digit is null and r.debrief is null, 'a wrong answer never returns the digit');
  select * into r from public.check_vault_case(a, 1::smallint, array[2, 5, 6]::smallint[], 'cbit');
  out := out || pg_temp.check(not r.cracked and r.blocked = 1 and r.digit is null, 'blocking a genuine payment does not crack it');
  select * into r from public.check_vault_case(a, 1::smallint, '{}'::smallint[], 'cbit');
  out := out || pg_temp.check(not r.cracked and r.caught = 0, 'no flags is a valid wrong answer');
  out := out || pg_temp.check((select count(*) = 0 from public.vault_board()), 'wrong answers do not reach the board');

  select * into r from public.check_vault_case(a, 1::smallint, array[5, 2]::smallint[], null);
  out := out || pg_temp.check(r.cracked and r.digit = 7 and r.debrief = 'test debrief', 'the exact set cracks it in any order');
  out := out || pg_temp.check((select count(*) = 0 from public.vault_board()), 'a solve without a college stays off the board');
  perform public.check_vault_case(a, 1::smallint, array[5, 2]::smallint[], 'cbit');
  perform public.check_vault_case(a, 1::smallint, array[5, 2]::smallint[], 'vasavi');
  select * into r from public.vault_board();
  out := out || pg_temp.check(r.college_id = 'cbit' and r.solved = 1, 'a repeat fills in the college once and never doubles');
  perform public.check_vault_case(b, 1::smallint, array[5, 2]::smallint[], 'cbit');
  select * into r from public.vault_board();
  out := out || pg_temp.check(r.solved = 2 and r.investigators = 2, 'a second player adds to the college');

  out := out || pg_temp.expect_err('a locked case is refused', format('select * from public.check_vault_case(%L, 2::smallint, array[1]::smallint[], null)', a), 'case_locked');
  out := out || pg_temp.expect_err('an unknown case is refused', format('select * from public.check_vault_case(%L, 9::smallint, array[1]::smallint[], null)', a), 'case_locked');
  out := out || pg_temp.expect_err('an out-of-range payment is refused', format('select * from public.check_vault_case(%L, 1::smallint, array[13]::smallint[], null)', a), 'invalid_flags');
  out := out || pg_temp.expect_err('repeated flags are refused', format('select * from public.check_vault_case(%L, 1::smallint, array[2, 2]::smallint[], null)', a), 'invalid_flags');
  out := out || pg_temp.expect_err('an odd college id is refused', format('select * from public.check_vault_case(%L, 1::smallint, array[2, 5]::smallint[], %L)', gen_random_uuid(), '<b>x</b>'), '23514');

  set local role anon;
  out := out || pg_temp.expect_err('anon cannot check a case', format('select * from public.check_vault_case(%L, 1::smallint, array[2]::smallint[], null)', a), '42501');
  out := out || pg_temp.expect_err('anon cannot read the board', 'select * from public.vault_board()', '42501');
  out := out || pg_temp.expect_err('anon cannot read the answers', 'select * from private.vault_cases', '42501');
  set local role authenticated;
  out := out || pg_temp.expect_err('signed-in users cannot read the answers', 'select * from private.vault_cases', '42501');
  reset role;
  raise exception E'\n%', out;
end $test$;
