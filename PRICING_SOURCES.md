# Pricing sources

All prices USD per 1M tokens, text models, standard (non-priority) tier, checked **2026-12-16** from official pages. First pass was gathered by a page-fetching research agent whose fetcher summarises pages; a second pass on the figures that drive savings is listed under "Verification status". Anything the pages do not state is marked NOT VERIFIED and the engine treats it as unavailable (no cache or no batch), never as a guess.

## OpenAI
- gpt-6.3-astra (flagship): input $8.00 / output $40.00 — https://developers.openai.com/api/docs/pricing — checked 2026-12-16
- gpt-6.2-sol (mid): input $2.00 / output $10.00 — same URL — checked 2026-12-16
- gpt-6-luna (smallest): input $0.10 / output $0.50 — same URL — checked 2026-12-16
- Prompt caching: read $0.40 / $0.10 / $0.01; write (30m) $10.00 / $2.50 / $0.125 (astra / sol / luna; write rates are totals) — https://developers.openai.com/api/docs/guides/prompt-caching — checked 2026-12-16
- Batch: 50% off input and output (astra 4.00/20.00, sol 1.00/5.00, luna 0.05/0.25) — https://developers.openai.com/api/docs/guides/batch — checked 2026-12-16
- Batch x caching: VERIFIED 2026-12-17 on the Batch/Flex tab of https://developers.openai.com/api/docs/pricing. That table lists cached input and cache write at half the standard rate (astra cached input 0.20, 30m write 5.00; sol 0.05 / 1.25; luna 0.005 / 0.0625), so the two discounts stack. The 12h write option (astra 20.00 standard) is not modelled.
- Requests over 272K input tokens are priced higher (astra 16/60); not modelled, see Limits.

## Anthropic
- claude-fable-5-2 (flagship): input $8 / output $40 — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
- claude-sonnet-5-5 (mid): input $2 / output $10 — same URL — checked 2026-12-16
- claude-haiku-5-5 (smallest): input $0.10 / output $0.50 (prompts up to 100K) — same URL — checked 2026-12-16
- Prompt caching: read $0.20 / $0.10 / $0.01; write (5m) $10 / $2.50 / $0.125 — https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-16
- Batch: 50% off; the pricing page states batch and caching discounts combine — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
- Minimum cacheable prompt: 512 tokens (as read from the caching page).

## Google
- gemini-4-carbon (flagship): input $4.00 / output $20.00 — https://aistudio.google.com/docs/pricing — checked 2026-12-16
- gemini-4-neon (mid): input $3.00 / output $15.00 — same URL — checked 2026-12-16
- gemini-3.5-flash-lite (smallest): input $0.30 / output $2.50 — same URL — checked 2026-12-16
- Caching: read $0.20 / $0.15 / $0.03 (flash-lite read and no write price re-read in a browser 2026-12-17; the page also lists storage at $1.00 per 1M tokens per hour for explicit caches, which the engine does not model); no write charge today (implicit caching; a 1.25x write charge starts 2027-01-12 on Gemini 4); minimum 4,096 tokens on Gemini 4 — https://aistudio.google.com/docs/caching — checked 2026-12-16
- Batch: 50% off (Carbon 2.00/10.00, Neon 1.50/7.50, flash-lite 0.15/1.25) with cache reads discounted further in the batch table — https://aistudio.google.com/docs/pricing — checked 2026-12-16

## Mistral
- mistral-large-4-0 (flagship): input $0.70 / output $2.10 — https://docs.mistral.ai/inference/pricing — checked 2026-12-17 in a browser. VERIFIED. The 0.5 / 1.5 figure appears only as an example sentence in the FAQ on mistral.ai/pricing; the price tables on the docs pricing page use 0.7 / 2.1, so the engine uses 0.7 / 2.1.
- mistral-small-4-0-26-03 (mid): input $0.15 / output $0.60 — same URL — checked 2026-12-16
- ministral-3-3b-25-12 (smallest): input $0.10 / output $0.10 — same URL — checked 2026-12-16
- Caching: Large 4 cache read $0.07; Small 4 and Ministral: none listed; no write charge is listed on the pricing page, TTL NOT VERIFIED (engine treats write as free) — https://docs.mistral.ai/inference/pricing — checked 2026-12-17
- Batch: 50% off, VERIFIED per model with the Batch toggle on https://docs.mistral.ai/inference/pricing — checked 2026-12-17 (Large 4 0.35 in / 1.05 out; Small 4 0.075 / 0.3; Ministral 3B 0.05 / 0.05). Large 4 cached input in batch is $0.035, which is half of $0.07, so batch stacks with the cache read on Large 4. Small 4 and Ministral have no cache price, so stacking does not apply.

## DeepSeek
- deepseek-v4-pro (flagship): input (cache miss) $1.32 / output $3.96 at peak, half off-peak — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
- deepseek-flash (smallest): input $0.30 / output $1.20 at peak — same URL — checked 2026-12-16
- DeepSeek lists only these two current models, so there is no mid-tier DeepSeek entry (assumption logged in BUILD_LOG).
- Caching is automatic: read $0.044 (pro) / $0.006 (flash) at peak, no write charge — https://api-docs.deepseek.com/guides/kv_cache — checked 2026-12-16
- Batch: none listed. The engine uses peak-hour prices (01:00–04:00 and 06:00–10:00 UTC weekdays) because they are the conservative case.

## Open-weight on a hosted provider: Qwen on Together AI
- Qwen/Qwen4-Max (flagship): input $1.50 / output $4.50 — https://www.together.ai/pricing — checked 2026-12-16
- Qwen/Qwen3.6-Plus (mid): input $0.50 / output $3.00 — same URL — checked 2026-12-16
- Qwen/Qwen3.8-Flash (smallest): input $0.15 / output $0.47 — same URL — checked 2026-12-16
- Caching: Qwen4-Max read $0.075, no write charge; the others have none listed — https://docs.together.ai/docs/prompt-caching — checked 2026-12-16
- Batch: NOT VERIFIED for these models (50% is named only for two speech models) — https://docs.together.ai/docs/batch-inference — treated as no batch.
- Model ids VERIFIED 2026-12-17 on the per-model pages www.together.ai/models/qwen4-max, /qwen36-plus and /qwen3-8-flash, which show the API strings Qwen/Qwen4-Max, Qwen/Qwen3.6-Plus and Qwen/Qwen3.8-Flash. Prices on www.together.ai/pricing match the figures above. Together's docs model list (docs.together.ai/docs/serverless-models) still does not list these three ids, so availability is as stated by the pricing and model pages only. Groq's Llama models show "Contact sales", so no Groq or Llama entry is used.

## Catalog gaps against the brief
The brief asks for flagship, mid and smallest for each of six providers (18 models). The catalog has 17. DeepSeek's official pricing page lists only two current models (V4 Pro and Flash), so DeepSeek has no mid entry. No model was added without an official page. The README states the same.

## Limits of the engine (stated, not hidden)
- Requests above the long-context thresholds (OpenAI 272K, Haiku 5.5 100K input) are priced higher by the providers; the form warns above 100K average input tokens and the engine does not reprice them.
- Reasoning/thinking tokens are billed as output on most providers; users should enter output tokens including thinking.
- Cache hit rate is assumed to be 90%; misses pay the write price (or normal input price where no write charge exists).
- Minimum cacheable prefix length is applied per model (OpenAI 1,024, Anthropic 512, Google 4,096, others none stated).

## Verification status
Second pass done 2026-12-17 in a real browser (Mistral Large 4 price, OpenAI batch x cache stacking, Together Qwen ids, Gemini Flash-Lite cache). No figure in the catalog is an unmarked guess. Still NOT VERIFIED and treated as unavailable: Mistral cache write and TTL, Together batch and cache for Qwen3.6 Plus and Qwen3.8 Flash.
