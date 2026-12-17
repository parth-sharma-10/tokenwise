# 04 Intake schema, inferred-field marking, fallback
Type: grilling (HITL)
Status: resolved
Blocked by: none

## Question
Zod schema for extracted lines (provider/model must be catalog ids or null; each numeric field carries `source: "stated" | "inferred"`). How are unknown values shown (blank vs defaulted-and-flagged)? Edit UX before any cost is computed. Failure modes that fall back to the manual form: network error, 8s timeout, invalid JSON, schema failure, model not in catalog, daily cap hit, rate limit. Which small model, max input chars (proposal 1,500), max output tokens, one retry or none? What is the first example input set (the support-bot prompt from the brief plus 4 adversarial ones) for the intake tests and PROMPTS.md?

## Answer (2026-12-17)
- Schema: `src/intake/schema.ts`. Each field is `{value, source: "stated" | "inferred"}`. `modelId.value` is a catalog id or null (user named none). A named model that is not in the catalog is a failure (`model_not_in_catalog`), not a silent swap.
- Unknown values: the model fills an estimate and marks it `inferred`; the review screen shows an amber "inferred" badge. A null model shows "not stated (pick one)" and loads as GPT-6.3 Astra for the user to change.
- Edit UX: the helper's answer is shown for review; "Load into the form to edit" copies it into the normal form and hides results. No cost is shown until the user presses "Show my savings".
- Fallback to the manual form, with a message, for: network error, 8s timeout, invalid JSON, schema failure, model not in catalog, daily cap, rate limit, plus input over 1,500 characters and HTTP errors from the provider.
- Model: claude-haiku-5-5 ($0.10 / $0.50 per 1M). Max output 800 tokens. No retry: a retry would break the 8s budget.
- Inputs for tests and PROMPTS.md: the brief's support-bot description plus adversarial ones (prompt injection, a model not in the catalog, per-day volumes, no numbers at all). Test fixtures are in `src/intake/schema.test.ts`; live-model runs are recorded in PROMPTS.md when a key is available.
