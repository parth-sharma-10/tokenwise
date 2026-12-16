# Build log

## Day 1 — 2026-12-16
**Hours worked:** TODO (Parth to fill in)
**Shipped today:** Decision map and day plan for the build. A deterministic cost engine (levers applied in the order downgrade, routing, caching, batch; committed capacity kept as a separate scenario) with 12 passing tests. A 17-model price catalog with a source URL and check date for every figure (PRICING_SOURCES.md). Quality tiers per task type with evidence and judgment flagged (MODEL_TIERS.md). A manual workload form that persists on reload, and a results summary with a lever chart. CI workflow for lint, type-check and tests.
**Learned:** Per-task benchmark data for these models was mostly not retrievable, so most tiers are judgment calls and are labelled that way. Several prices conflict between pages (for example Mistral Large) and need a second check before submission. Cache savings vanish when routing replaces the cached model, which the engine now handles without double-counting.
**Stuck on:** Two commands failed in the process: an rsync copied a second .git over the repo and replaced the first commit, so history was rebuilt as separate commits. A hook also blocks pushing to main, so the first push to GitHub is waiting on that.
**Tomorrow:** Verify the manual flow in a browser, build the AI intake route with the $5/day cap, and start the first customer call.
