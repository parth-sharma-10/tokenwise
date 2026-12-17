# 05 Backend: email, public reports without PII, hard $5/day cap under concurrency
Type: research (AFK) then confirm
Status: resolved (database and cap built; email and reports on Day 4)
Blocked by: none

## Question
Provisional answer: Supabase Postgres. Verify against current docs: (a) a single SQL function that atomically reserves worst-case LLM cost (`UPDATE spend SET usd = usd + $est WHERE day = today AND usd + $est <= 5 RETURNING`) so concurrent requests cannot overshoot, with refund of the unused estimate after the call; (b) per-IP rate limit through the same database (fixed-window counter, hashed IP); (c) `reports` (public JSON, no PII, unguessable id) separate from `leads` (email etc.) with RLS so the anon key can read only reports; (d) Resend free-tier limits and sender-domain requirement for sending to arbitrary addresses (fallback if no domain: documented limitation); (e) dynamic OG image with `next/og` on Vercel and the metadata API. Output: schema SQL sketch and the documented cap-hit behaviour.

## Answer (2026-12-17)
Supabase Postgres, same SQL runs on any Postgres. Verified locally against Postgres 18; not yet applied to Supabase.
- (a) `db/schema.sql`: `reserve_spend` inserts the day row if missing, then one `UPDATE ... SET usd = usd + est WHERE usd + est <= cap`, returns whether a row changed. `settle_spend` replaces the estimate with the real cost after the call. Proof: `scripts/prove-cap.ts` fires 100 concurrent reservations of $0.25 against a $5 cap: 20 granted, 80 refused, total exactly $5.000000.
- (b) Per-IP limit: `take_rate_slot`, fixed hourly window, 10 calls per IP, IP stored only as a salted SHA-256.
- (c) RLS is on for both tables with no policies, so the anon key reads nothing. `reports` and `leads` are Day 4.
- (d) Resend and sender-domain limits: not yet checked; Day 4.
- (e) `next/og` and metadata API: Day 4.
- Cap-hit behaviour: the route answers `{ok:false, reason:"daily_cap"}` and the page shows a message pointing to the manual form. The manual form never calls the LLM, so it keeps working at any spend. A timed-out call keeps its whole estimate (it may have been billed); other failures refund it.
