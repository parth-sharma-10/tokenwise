import type { Tier, TaskType } from "@/engine/types";
// PLACEHOLDER until MODEL_TIERS.md research lands; do not ship.
const flat = (n: Tier): Record<TaskType, Tier> => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n });
export const TIERS: Record<string, Record<TaskType, Tier>> = {
  "gpt-6.3-astra": flat(1), "gpt-6.2-sol": flat(2), "gpt-6-luna": flat(3),
  "claude-fable-5-2": flat(1), "claude-sonnet-5-5": flat(2), "claude-haiku-5-5": flat(3),
  "gemini-4-carbon": flat(1), "gemini-4-neon": flat(2), "gemini-3.5-flash-lite": flat(3),
  "mistral-large-4-0": flat(2), "mistral-small-4-0-26-03": flat(3), "ministral-3-3b-25-12": flat(3),
  "deepseek-v4-pro": flat(2), "deepseek-flash": flat(3),
  "qwen4-max": flat(2), "qwen3-6-plus": flat(3), "qwen3-8-flash": flat(3),
};
