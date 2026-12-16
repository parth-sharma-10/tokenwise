# Tokenwise (Meterline LLM Cost Optimizer take-home)

The brief is the source of truth; `docs/BRIEF-CHECKLIST.md` is a working extract (Parth: drop the original at `docs/BRIEF.md`). Plan and decision map: `.scratch/meterline/`.

## Agent skills
- Issue tracker: local markdown, see `docs/agents/issue-tracker.md`
- Triage labels: `docs/agents/triage-labels.md`
- Domain docs: `docs/agents/domain.md`

## Rules
- Commit on the day the work happens; never backdate. Conventional Commits. No AI trailers.
- Cost maths is deterministic code. The LLM is used only for plain-English intake.
- Every price traces to PRICING_SOURCES.md; every tier placement to MODEL_TIERS.md.
- BUILD_LOG.md and CUSTOMER_CONVERSATIONS.md hold only real dates, hours and real quotes from Parth.
