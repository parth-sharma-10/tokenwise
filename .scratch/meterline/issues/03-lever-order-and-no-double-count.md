# 03 Lever order, interactions, and the no-double-count proof
Type: grilling (HITL; Parth is the human, defaults below are my proposal)
Status: open
Blocked by: 01

## Question
Proposed order per line, each lever priced on the state left by the previous one:
1. Baseline. 2. Downgrade (replace traffic with cheapest model meeting the tier floor). 3. Routing (only the part of a line that stays on a premium model; easy share goes to the same provider's smallest model; assumed split by task type, e.g. classification 70%, summarisation 50%, chat 40%, RAG 30%, code 20%, agentic 10%). 4. Caching (on the model now serving each traffic slice). 5. Batch (on the waitable share; stacks with cache only where ticket 01 says the provider allows it, else take the larger saving). 6. Committed capacity: flat 20% off list, reported as a separate scenario on the optimised figure, not inside the lever chart.
Open points: Is a downgrade all-or-nothing or does "good enough" allow a partial move? Do routed requests keep the original cache prefix? Which numbers are shown as "headline" (with or without the 20%)?
Proof strategy to confirm: engine represents each line as traffic slices {model, requests, cachedShare, batchShare}; lever saving = cost(before) - cost(after), so contributions telescope to total; tests: telescoping identity, cache saving on a replaced model is 0, optimised <= current, final state matches an independent direct formula.
Output: ARCHITECTURE section "Cost engine" and the engine's TypeScript types.
