# Plan: one verifiable milestone per day (Day 1 = release day R; Day 6 = R+5; R+6 reserve until 11:59 PM IST)

Rules: commit on the day, conventional messages, never backdate. Each evening Parth writes the real BUILD_LOG entry (hours are his; zero if off). Docs that need real evidence (CUSTOMER_CONVERSATIONS, RETRO, BUILD_LOG) are written from his notes only.
Parth-only accounts needed by Day 1: GitHub (public repo), Vercel, Supabase, Resend (a verified sending domain is needed to mail anyone but yourself; if none, say so in README), Anthropic API key with a $5 monthly console limit as a second cap.

| Day | Milestone | Done-check (a command or a URL) |
|---|---|---|
| 1 | Manual form -> deterministic engine -> visible result, CI, deploy path, outreach | `pnpm test` green (>=3 engine tests); manual workload shows 3 headline numbers locally; CI green on main; Vercel URL serves the page (even if rough); outreach sent to >=6 people; interview questions file exists |
| 2 | Full 18-model catalog + sources, tiers, lever engine, results breakdown, top-3, chart | `pnpm test` >=8 tests incl. telescoping no-double-count; PRICING_SOURCES/MODEL_TIERS complete with dates; results page shows all brief items; call 1 held and noted |
| 3 | Schema-validated intake, inferred-field review, manual fallback, IP/input/daily-cap checks | 2+ schema tests; kill the key -> manual form with message; 20 parallel requests cannot push spend past $5 (script prints total); call 2 held |
| 4 | Reports storage, leads, email, public share URL, dynamic OG, full flow on the deployment | On the live URL: form -> results -> email -> inbox link -> public page without PII -> OG image URL returns PNG with the savings figure; call 3 held; all 3 conversations done |
| 5 | Fix live-test issues and user feedback; Lighthouse; docs; screenshots; demo video | Lighthouse mobile on live URL: P>=85, A>=90, BP>=90 (screenshot kept); CI green; 3+ screenshots; demo link; GTM, UNIT_ECONOMICS, LANDING_COPY, METRICS, ARCHITECTURE drafted |
| 6 | Audit and submit prep | Checklist below all ticked; `git log --pretty=format:"%ad" --date=short \| sort -u \| wc -l` >= 5; latest commit green; Form answers ready for Parth to paste |

Day 6 audit list: public repo opens logged out; live URL opens in private window; every root filename exact (`docs/BRIEF-CHECKLIST.md` lists them); word counts (GTM/UNIT 300-700, METRICS 200-500, RETRO 150-400 x5, conversations 150-300 x3); TESTS.md matches real test names and `pnpm test` count >= 8; no secrets (`git grep -nE 'sk-|service_role'` empty, bundle checked); BUILD_LOG has 6 entries matching git dates; RETRO discloses AI use; bonus untouched unless all green.

## Dependencies adjusted from your sequence
- Ticket 01 (prices) runs as research on Day 1 alongside the engine; Day 1 engine uses a typed catalog with a handful of verified models, so the shape is final even though the catalog is not.
- Ticket 03 (lever order) is settled on Day 1 before engine code (defaults in the ticket are accepted unless you object).
- Ticket 04 (intake contract) moves its decision to Day 2 evening; Day 3 builds it.
- Ticket 05 (backend) resolves Day 2 so Day 3 can build the spend cap and Day 4 the storage on one database.
- Customer calls: Day 2, 3, 4 (one each), 10-15 min, notes within the hour. If a call slips, Day 4 still holds the third; do not invent one.

## Pasteable prompts (run each in a session started in ~/Code/Personal/tokenwise)

### Day 1
Read CLAUDE.md, docs/BRIEF-CHECKLIST.md, .scratch/meterline/map.md and plan.md. Resolve ticket 03 with its defaults (note anything you change in the ticket's Answer). Start ticket 01 research for OpenAI, Anthropic, Google only to get 4 verified models into a typed catalog (src/catalog). Scaffold Next.js App Router + TypeScript + Tailwind + Vitest + Zod with pnpm. Build the engine in src/engine as pure functions (types first), with tests, then a manual workload form (persisted to localStorage) that renders current spend, optimised spend and annual savings. Add .github/workflows/ci.yml (lint, tsc, test). Commit in small conventional commits. Draft the Vercel deploy steps in README and tell me exactly which accounts I must create. Then write .scratch/meterline/outreach.md (a message for me to send) and interview-questions.md. Don't touch BUILD_LOG or conversation files.

### Day 2
Read CLAUDE.md, map.md, plan.md. Finish ticket 01 and 02 (full 18 models, PRICING_SOURCES.md, MODEL_TIERS.md with sources and judgment notes), resolve 05. Implement levers per ticket 03's answer including the telescoping invariant and tests (>=8 total). Build results page: headline numbers, per-line breakdown, top-3 comparison, lever chart, honesty branches. Verify tests by breaking the engine once and seeing them fail. Commit per feature.

### Day 3
Read CLAUDE.md, map.md and ticket 04/05 answers. Build the intake API route: Zod schema, 8s timeout, input cap, per-IP limit and atomic daily cap in Postgres, fallback to manual form with a clear message, inferred-field badges and edit screen before calculation. Write PROMPTS.md. Add tests for invalid/valid LLM output. Prove the cap with a concurrent script and show me the output. Commit.

### Day 4
Read CLAUDE.md, map.md. Build reports + leads tables (RLS), save-report flow after results, Resend email with report link, /r/[id] public page without PII, generateMetadata, dynamic OG image with savings figure, Twitter card tags. Deploy and test the whole flow on the live URL; report each step pass/fail with evidence. Commit.

### Day 5
Read CLAUDE.md, map.md and my notes in .scratch/meterline/feedback.md. Fix live-test issues, run Lighthouse mobile against the live URL and fix to P>=85/A>=90/BP>=90, take screenshots, draft ARCHITECTURE, GTM, UNIT_ECONOMICS, LANDING_COPY, METRICS from the real conversations. Leave BUILD_LOG, CUSTOMER_CONVERSATIONS and RETRO for my notes.

### Day 6
Read CLAUDE.md and docs/BRIEF-CHECKLIST.md. Audit as a reviewer would: run the Day 6 audit list from plan.md, report pass/fail with command output, fix failures, then prepare the exact Google Form answers for me to paste. Do not submit.

## Customer conversations (you run them; Days 2-4)
Who: three people who pay for LLM APIs, 10-15 min. Mix: one early-stage founder, one developer at a company with a monthly bill over ~$500, one engineering lead. Sources: your Mifos/OpenELIS contacts, college seniors who interned at AI startups, X/LinkedIn DMs, Discords of LLM app builders. Not friends who only use ChatGPT.
Ask first, pitch last (questions in interview-questions.md, Day 1). Do not show the tool before they've told you how they pick models today. Show the results page last and watch where they stop trusting it.
Capture right after each call in `.scratch/meterline/feedback.md`: initials, role, stage, spend band, 3+ verbatim quotes (as said), the most surprising thing, one product change you will make. Only then I turn them into CUSTOMER_CONVERSATIONS.md, and each change becomes a commit referencing it. If a person gave no usable quote, it does not go in.
