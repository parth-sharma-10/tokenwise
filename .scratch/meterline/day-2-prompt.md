# Day 2 prompt (17 Dec 2026). Paste into a session started in ~/Code/Personal/tokenwise

Read CLAUDE.md, docs/BRIEF-CHECKLIST.md, .scratch/meterline/map.md, plan.md and issues 01-05.
State: Day 1 is built (engine with 12 tests, 17-model catalog, evidence-flagged tiers, manual form).
First check `git status -sb` and `gh run list`: CI must be green on origin/main. If c86ea34 is not
pushed, ask me to push it (a hook blocks you from pushing main). Never rewrite history again.
Commit with the noreply email already set in this repo.

Goal for today: a reviewer can trust the numbers, and the AI intake works with a hard $5/day cap.

1. Prices (ticket 01). Re-verify the disputed figures from official pages in a real browser:
   Mistral Large 4 (0.7/2.1 vs 0.5/1.5), Together Qwen model ids, OpenAI batch + caching stacking,
   Gemini Flash-Lite cache write. Update PRICING_SOURCES.md and prices.ts. Anything unverifiable
   stays marked NOT VERIFIED and the engine treats it as unavailable.
2. Catalog vs brief. The brief wants flagship, mid and smallest for each of six providers.
   DeepSeek has two models and one provider may be short. Reconcile honestly: add a model only if
   an official page supports it; otherwise document the gap in PRICING_SOURCES.md and README.
3. Tier honesty. Show on the results page that tiers are approximate, with a link to MODEL_TIERS.md.
   Re-check DeepSeek V4 Pro (23 vs 36) and Mistral Small 4 (4) on Artificial Analysis in a browser.
4. Resolve tickets 03, 04, 05 (write the Answer in each file). Ticket 05 decides the database;
   default is Supabase Postgres plus Resend.
5. Intake route (ticket 04). Zod schema, inferred-field badges, edit screen before any cost is
   computed, fallback to the manual form for: network error, 8s timeout, invalid JSON, schema
   failure, model not in catalog, daily cap, rate limit. 1,500-character input cap. Write
   PROMPTS.md with the real prompt, schema and what failed.
6. Spend cap. Atomic reservation in Postgres (UPDATE ... WHERE usd + est <= 5 RETURNING), refund of
   the unused estimate, per-IP rate limit in the same database. Prove it with a concurrent script
   and show me the output. No secrets in the repo; ask me for keys, never echo them.
7. Tests: at least 2 for LLM-output validation (valid and invalid). Break the code once and watch
   them fail. Total must stay at least 8 with at least 5 on the engine.
8. Verify in a browser (not just build): manual flow and intake flow, including a failure fallback.
   Run lint, typecheck, test, build. Commit per feature, conventional commits, no AI attribution.

Do not touch BUILD_LOG hours or CUSTOMER_CONVERSATIONS.md; those come from my real notes.
Do not start bonus features. Pause and ask me for: Supabase project and keys, Resend, an Anthropic
key with a $5 limit, the Vercel login, and the real release date.

Done-check: CI green on GitHub; intake works on localhost with a forced failure falling back;
the concurrency script shows spend never exceeding $5; PRICING_SOURCES.md has no unmarked guess.
