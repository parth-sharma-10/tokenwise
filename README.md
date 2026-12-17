# Tokenwise

Estimates how much a team could save on LLM API spend, using published prices and a deterministic cost engine.

## Catalog coverage
17 models across six providers. The brief asks for flagship, mid and smallest from each provider (18). DeepSeek's official pricing page lists only two current models, so DeepSeek has no mid entry and none was invented. See PRICING_SOURCES.md.

## Environment variables
Set `DATABASE_URL` (Postgres), `ANTHROPIC_API_KEY`, `IP_HASH_SALT` (any random string) and optionally `ANTHROPIC_BASE_URL`, server-side only. Apply `db/schema.sql` to the Postgres database before using the AI intake. Without `DATABASE_URL` or a key, the intake reports "not available" and the manual form still works.

## Daily cap and intake
`POST /api/intake` reserves a worst-case cost in Postgres before each LLM call, so total spend cannot pass $5 a day even under concurrent requests (`npx tsx scripts/prove-cap.ts` with a local `DATABASE_URL`). At the cap, or after any failure, the page falls back to the manual form.
