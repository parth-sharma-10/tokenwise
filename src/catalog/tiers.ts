import type { Tier, TaskType } from "@/engine/types";

// Quality tier per model and task: 1 frontier, 2 good enough, 3 cheapest acceptable,
// 4 not recommended. Evidence and judgment flags live in MODEL_TIERS.md.
type Row = [chat: Tier, classification: Tier, summarisation: Tier, code: Tier, rag: Tier, agentic: Tier];

const row = ([chat, classification, summarisation, code, rag, agentic]: Row): Record<TaskType, Tier> => ({
  chat,
  classification,
  summarisation,
  code,
  rag,
  agentic,
});

export const TIERS: Record<string, Record<TaskType, Tier>> = {
  "gpt-6.3-astra": row([1, 2, 2, 1, 1, 1]),
  "gpt-6.2-sol": row([2, 2, 2, 2, 2, 2]),
  "gpt-6-luna": row([3, 3, 3, 3, 3, 4]),
  "claude-fable-5-2": row([1, 2, 2, 1, 1, 1]),
  "claude-sonnet-5-5": row([2, 2, 2, 2, 2, 2]),
  "claude-haiku-5-5": row([3, 3, 3, 3, 3, 4]),
  "gemini-4-carbon": row([2, 2, 2, 1, 2, 2]),
  "gemini-4-neon": row([2, 2, 2, 1, 2, 1]),
  "gemini-3.5-flash-lite": row([3, 3, 3, 4, 3, 4]),
  "mistral-large-4-0": row([3, 3, 3, 3, 3, 3]),
  "mistral-small-4-0-26-03": row([4, 3, 3, 4, 4, 4]),
  "ministral-3-3b-25-12": row([4, 3, 4, 4, 4, 4]),
  "deepseek-v4-pro": row([3, 3, 3, 3, 3, 3]),
  "deepseek-flash": row([3, 3, 3, 3, 3, 3]),
  "qwen4-max": row([3, 3, 3, 3, 3, 3]),
  "qwen3-6-plus": row([3, 3, 3, 4, 3, 4]),
  "qwen3-8-flash": row([3, 3, 3, 4, 3, 4]),
};
