# Map: Tokenwise (Meterline LLM Cost Optimizer)
Label: wayfinder:map | Charted: 2026-12-16 (release date not yet supplied; plan is Day 1-6)

## Destination
A deployed tool an engineer can use to estimate LLM savings, review the assumptions, and share a report. A reviewer can reproduce the math, run the tests, and check every required submission file (`docs/BRIEF-CHECKLIST.md`).

## Notes
- Brief is the source of truth. Make assumptions, log them in BUILD_LOG.md, do not ask Meterline.
- Deadline = release + 6 days, 11:59 PM IST. Day 1 = release day R. Day 6 = R+5 (audit and submit). R+6 is reserve, not a work day.
- Plan, don't do: tickets resolve decisions. Execution lives in `plan.md` milestones.
- Provisional stack (decided at charting, ticket 05 verifies, overturn only on evidence): Next.js App Router + TypeScript, Vercel, Supabase Postgres, Resend, `next/og`, Vitest, Zod, Tailwind (no template).
- Product name: Tokenwise. Provisional LLM for intake: smallest current model of one provider, picked in ticket 04.
- Bonus features are out of the schedule until every required check passes.

## Decisions so far
<!-- appended on resolve: - [title](issues/NN-slug.md): gist -->

## Not yet specified
- Honesty thresholds: exact rule for "already efficient" and the <$50 / >$1,000 branches (hangs on engine output shape from 03).
- Report data model: what is stored public vs private (hangs on 05).
- Visual direction of the results page and share card (hangs on result shape from 03).
- Lighthouse budget: font/chart weight choices (hangs on chart library pick at Day 2).
- GTM / UNIT_ECONOMICS numbers (hang on real conversation findings).

## Out of scope
- All bonus features (spot-check, CSV import, price alerts, widget, launch post) until required checks pass.
- Auth/login, payments, multi-currency, real Meterline API.
