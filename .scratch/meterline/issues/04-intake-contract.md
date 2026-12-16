# 04 Intake schema, inferred-field marking, fallback
Type: grilling (HITL)
Status: open
Blocked by: none

## Question
Zod schema for extracted lines (provider/model must be catalog ids or null; each numeric field carries `source: "stated" | "inferred"`). How are unknown values shown (blank vs defaulted-and-flagged)? Edit UX before any cost is computed. Failure modes that fall back to the manual form: network error, 8s timeout, invalid JSON, schema failure, model not in catalog, daily cap hit, rate limit. Which small model, max input chars (proposal 1,500), max output tokens, one retry or none? What is the first example input set (the support-bot prompt from the brief plus 4 adversarial ones) for the intake tests and PROMPTS.md?
