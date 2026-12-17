# Model quality tiers

Tiers drive the "downgrade" and "routing" levers. A model can only be recommended for a
task if its tier is at or below the floor for the requested quality.

| Tier | Meaning | Allowed when quality is |
|---|---|---|
| 1 | Frontier | frontier, good enough, cheapest |
| 2 | Good enough | good enough, cheapest |
| 3 | Cheapest acceptable | cheapest |
| 4 | Not recommended for this task | never |

Source of truth for the numbers is `src/catalog/tiers.ts`. Research date: 2026-12-16.

## Honest limits of the evidence

Per-task benchmark scores for these models were mostly not retrievable. Artificial Analysis
(AA) per-task pages loaded without chart data, and LMArena (arena.ai) returned 403. So:

- **E** = a score or provider statement I read. **J** = my judgment, using the AA Intelligence
  Index as a proxy (about 55 and above = tier 1 or 2, 36 to 54 = tier 2 or 3, below = tier 3 or 4).
- Chat, summarisation and RAG tiers are **J for every model**. No per-task benchmark was found.
- Tier 1 is the only tier backed by evidence anywhere, and only by one benchmark per cell.
- The tool does not claim these tiers are measured. The results page should say so.

## Evidence

AA Intelligence Index (https://artificialanalysis.ai/leaderboards/models, read 2026-12-16):

| Model | Index | Note |
|---|---|---|
| claude-fable-5-2 | 65 | |
| gpt-6.3-astra | 64 | |
| gemini-4-neon | 62 | |
| gemini-4-carbon | 60 | |
| gpt-6.2-sol | 57 | |
| claude-sonnet-5-5 | 55 | |
| qwen4-max | 43 | |
| deepseek-flash | 41 | closest AA row name, not exact |
| claude-haiku-5-5 | 37 | |
| qwen3-8-flash | 28 | closest AA row name ("3.8-Flash-Next") |
| gpt-6-luna | 28 | |
| mistral-large-4-0 | 26 | |
| deepseek-v4-pro | 23 | re-read in a browser 2026-12-17: row "DeepSeek V4 Pro 0813 Max" shows 23; the 36 snippet is not on the leaderboard page |
| gemini-3.5-flash-lite | 12 | |
| mistral-small-4-0-26-03 | 4 | re-read 2026-12-17: row "Mistral Small 4 Reasoning" shows 4; low but confirmed, tiers stay as set |
| ministral-3-3b-25-12 | none | AA lists 3B/8B/14B rows without an index |
| qwen3-6-plus | none | not listed |

Task-specific evidence used:

- **Code and agentic tier 1:** Terminal-Bench 4.1 (GPT-6.3 Astra 66.2 to 66.7%), FrontierCode 2.0
  (Fable 5.2 about 49%), Coding Agent Index v2.1 via a third-party blog (Gemini 4 Neon 58.64,
  Fable 5.2 58.47, Gemini 4 Carbon about 55.44, derived).
- **RAG:** AA-Omniscience net score 64 to 67 for Fable 5.2; Gemini 4 Carbon hallucination rate 4%.
- **Classification:** only Claude Haiku 5.5's provider docs name classification, extraction and routing.
  Other small models are described as "high-volume" or "efficient" without naming tasks.

## Tier table

| Model | Chat | Classif. | Summ. | Code | RAG | Agentic |
|---|---|---|---|---|---|---|
| gpt-6.3-astra | 1 J | 2 J | 2 J | 1 E | 1 J | 1 E |
| gpt-6.2-sol | 2 J | 2 J | 2 J | 2 J | 2 J | 2 J |
| gpt-6-luna | 3 J | 3 J | 3 J | 3 J | 3 J | 4 J |
| claude-fable-5-2 | 1 J | 2 J | 2 J | 1 E | 1 E | 1 E |
| claude-sonnet-5-5 | 2 J | 2 J | 2 J | 2 J | 2 J | 2 J |
| claude-haiku-5-5 | 3 J | 3 E | 3 J | 3 J | 3 J | 4 J |
| gemini-4-carbon | 2 J | 2 J | 2 J | 1 E | 2 E | 2 E |
| gemini-4-neon | 2 J | 2 J | 2 J | 1 E | 2 J | 1 E |
| gemini-3.5-flash-lite | 3 J | 3 J | 3 J | 4 J | 3 J | 4 J |
| mistral-large-4-0 | 3 J | 3 J | 3 J | 3 J | 3 J | 3 J |
| mistral-small-4-0-26-03 | 4 J | 3 J | 3 J | 4 J | 4 J | 4 J |
| ministral-3-3b-25-12 | 4 J | 3 J | 4 J | 4 J | 4 J | 4 J |
| deepseek-v4-pro | 3 J | 3 J | 3 J | 3 J | 3 J | 3 J |
| deepseek-flash | 3 J | 3 J | 3 J | 3 J | 3 J | 3 J |
| qwen4-max | 3 J | 3 J | 3 J | 3 J | 3 J | 3 J |
| qwen3-6-plus | 3 J | 3 J | 3 J | 4 J | 3 J | 4 J |
| qwen3-8-flash | 3 J | 3 J | 3 J | 4 J | 3 J | 4 J |

## Decisions where I departed from the raw evidence

- **Mistral Large 4** is tier 3 everywhere. Its docs claim "agentic coding", but the AA index (26)
  disagrees. I chose the score.
- **DeepSeek V4 Pro** is tier 3 everywhere because its index is 23 or 36 depending on source.
- **Mistral Small 4 and Ministral 3B** are kept at tier 3 for classification only. Their other
  tiers are 4 because of low or missing scores.
- **Qwen3.6 Plus** has no benchmark at all. Its tiers follow Qwen3.8 Flash, with code and agentic at 4.
- **Tier 2 for classification on flagships** is a cost-fit call, not a quality claim: they can do
  the task, but recommending them for it is wasteful.

## Open items

- Re-check DeepSeek V4 Pro (23 vs 36) and Mistral Small 4 (4) in a real browser.
- LMArena chat ratings were not available (403). Chat tiers are proxy-only.
- Per-task AA evaluation charts need a browser; WebFetch only saw static text.
