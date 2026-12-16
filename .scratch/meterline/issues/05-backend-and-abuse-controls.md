# 05 Backend: email, public reports without PII, hard $5/day cap under concurrency
Type: research (AFK) then confirm
Status: open
Blocked by: none

## Question
Provisional answer: Supabase Postgres. Verify against current docs: (a) a single SQL function that atomically reserves worst-case LLM cost (`UPDATE spend SET usd = usd + $est WHERE day = today AND usd + $est <= 5 RETURNING`) so concurrent requests cannot overshoot, with refund of the unused estimate after the call; (b) per-IP rate limit through the same database (fixed-window counter, hashed IP); (c) `reports` (public JSON, no PII, unguessable id) separate from `leads` (email etc.) with RLS so the anon key can read only reports; (d) Resend free-tier limits and sender-domain requirement for sending to arbitrary addresses (fallback if no domain: documented limitation); (e) dynamic OG image with `next/og` on Vercel and the metadata API. Output: schema SQL sketch and the documented cap-hit behaviour.
