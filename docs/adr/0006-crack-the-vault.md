# ADR 0006: Crack the vault

- Status: built on a branch, waiting for Revanth's review (26 Dec 2026)
- Scope: the Fraud Lab page (`/lab`): the vault, the college board, the case file, the investigator badge

## Context

Visitors get a reason to come back before registration opens: solve a fraud case, win a digit of a
five-digit code, move your college up a board. This repository is public, the hosting is free tier,
and the club hasn't decided whether it may collect emails.

## Decision

- **Answers live only in the database.** `private.vault_cases` holds which payments are the scam,
  the digit and the debrief. The page ships the statement; the server says cracked or how close it
  was, never which payment was wrong. The answers are seeded by hand and are never committed. A unit
  test fails if an answer-like field appears in `src/config/vault.ts`.
- **Two functions are the only way in:** `check_vault_case` and `vault_board`, executable by the
  service role only. The tables have RLS on and deny everyone else.
- **Players are anonymous.** The browser makes a random id and keeps it, the digits and the college
  in localStorage. The server stores the id, the case, the college and the time. No names, no emails.
- **No per-visitor database read.** The board is cached for 60 seconds and shared by all visitors.
  Only pressing "Check my flags" reaches the database, at most 60 times a minute per IP (a campus
  shares one address).
- **The 60-second case is separate.** Its answers ship with the page, so it costs no server work and
  works offline. It gives no digit.
- **The badge is drawn in the browser.** The name and college typed for it are never sent.

## Consequences

- The board can be gamed: a new browser profile is a new player, and a case can be guessed with
  enough tries. That's fine for fun and bragging rights. **If the vault holds a real prize, tie it to
  registered teams first.**
- Clearing the browser loses the digits. Solving the case again brings the digit back.
- Opening a case takes two steps: insert its answers in the database, then add its statement to
  `src/config/vault.ts` and deploy. If only the code is live, players are told it isn't open yet.

## Going live

1. Decide the prize, the case writers and the dates (TODO: Pranathi, Revanth).
2. Replace the sample cases and set `vault.samples` to `false`. Check the college list.
3. Apply `supabase/migrations/20261226090000_vault_cases.sql` to production, run
   `supabase/tests/vault_rules.sql`, check the advisors, then seed the answers by hand.
4. Merge.
