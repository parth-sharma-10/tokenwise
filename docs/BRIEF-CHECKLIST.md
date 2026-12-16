# Brief checklist (extract; the original brief wins on any conflict)

Deadline = release date + 6 days, 11:59 PM IST. Late = not reviewed. Missing item = automatic rejection.

## Form items
1. Public GitHub repo. 2. Live URL (Vercel/Netlify/CF Pages/Render/Fly), reachable. 3. Root files below.

## Root files (exact names, plain Markdown)
README.md (2-3 sentence pitch, 3+ screenshots, demo video link, quick start + env vars, Decisions = 5 trade-offs, deployed URL)
ARCHITECTURE.md (Mermaid/ASCII diagram, input->report data flow, stack why, LLM cost/latency bounds, 10k reports/day)
BUILD_LOG.md (6 entries, format below) | RETRO.md (5 questions, 150-400 words each, AI disclosure) | TESTS.md (>=8 tests: >=5 engine incl. no-double-count, >=2 LLM-output validation)
.github/workflows/ci.yml (lint + type-check + test on push to main; latest commit green)
PRICING_SOURCES.md (`- <model>: input $X / output $Y per 1M tokens — URL — checked YYYY-MM-DD`; cache write/read lines) | MODEL_TIERS.md (tiers per task type, source each, judgment notes) | PROMPTS.md (full prompts, schema, why, what failed)
GTM.md (300-700 words) | UNIT_ECONOMICS.md (300-700, show math) | CUSTOMER_CONVERSATIONS.md (3 real, 150-300 words each: initials, role, stage, spend, 3+ quotes, most surprising, what changed)
LANDING_COPY.md (headline <=10 words, sub <=25, CTA, mocked-labelled social proof, 5 FAQ incl. "Is my data stored?" "How accurate is this?") | METRICS.md (200-500 words; not DAU)

BUILD_LOG entry format (exact):
## Day N — YYYY-MM-DD
**Hours worked:** X
**Shipped today:** ...
**Learned:** ...
**Stuck on:** ...
**Tomorrow:** ...
(day off: Hours worked: 0 + one-line reason)

## Six MVP features
1 Workload input: 6 providers (OpenAI, Anthropic, Google, Mistral, DeepSeek, hosted open-weight), flagship/mid/smallest each; multi-line; fields: model, req/month, avg in/out tokens, task type (chat, classification/extraction, summarisation, code gen, RAG/Q&A, agentic), quality req (must stay frontier / good enough / cheapest that works), repeated-prefix share, waitable-24h share; state persists on reload.
2 Plain-English intake: LLM -> JSON validated by schema; review/edit before any cost; inferred values marked; failure/timeout/invalid -> manual form + clear message; works with AI off; prompts in PROMPTS.md.
3 Cost engine (deterministic): current cost; downgrade; caching (real cache pricing); batch; routing (state split); committed capacity flat 20%; no double counting; show lever order and why.
4 Results: headline (current, optimised, annual savings); per-line table with one-sentence reason; top-3 options per line; lever contribution chart; >$1,000/mo -> Meterline CTA; <$50/mo or efficient -> say so honestly + price-drop signup.
5 Leads: email (+ optional company, role, spend band) after results; real backend; transactional email with report link; per-IP rate limit, max input length, hard daily LLM cap; document cap-hit behaviour.
6 Share URL: unique public URL; email/company stripped; dynamic OG image with savings figure; Twitter card tags.
Constraints: Lighthouse mobile Perf>=85, A11y>=90, BP>=90; no secrets in repo/bundle; LLM via server; <= $5/day LLM spend per visitor-abuse; no site builders/dashboard templates.
Git: commits on >=5 distinct days; Conventional Commits; meaningful messages.
Bonus (only after all above pass): spot-check, usage CSV import, price alerts, widget, launch post.
