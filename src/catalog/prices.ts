// Prices and rules: see PRICING_SOURCES.md (checked 2026-12-16). Tiers: MODEL_TIERS.md.
import type { Model } from "@/engine/types";
import { TIERS } from "./tiers";

type Priced = Omit<Model, "tiers">;

const priced: Priced[] = [
  { id: "gpt-6.3-astra", provider: "OpenAI", name: "GPT-6.3 Astra", size: "flagship", inputPer1M: 8, outputPer1M: 40, cacheReadPer1M: 0.4, cacheWritePer1M: 10, minCacheTokens: 1024, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "gpt-6.2-sol", provider: "OpenAI", name: "GPT-6.2 Sol", size: "mid", inputPer1M: 2, outputPer1M: 10, cacheReadPer1M: 0.1, cacheWritePer1M: 2.5, minCacheTokens: 1024, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "gpt-6-luna", provider: "OpenAI", name: "GPT-6 Luna", size: "small", inputPer1M: 0.1, outputPer1M: 0.5, cacheReadPer1M: 0.01, cacheWritePer1M: 0.125, minCacheTokens: 1024, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "claude-fable-5-2", provider: "Anthropic", name: "Claude Fable 5.2", size: "flagship", inputPer1M: 8, outputPer1M: 40, cacheReadPer1M: 0.2, cacheWritePer1M: 10, minCacheTokens: 512, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "claude-sonnet-5-5", provider: "Anthropic", name: "Claude Sonnet 5.5", size: "mid", inputPer1M: 2, outputPer1M: 10, cacheReadPer1M: 0.1, cacheWritePer1M: 2.5, minCacheTokens: 512, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "claude-haiku-5-5", provider: "Anthropic", name: "Claude Haiku 5.5", size: "small", inputPer1M: 0.1, outputPer1M: 0.5, cacheReadPer1M: 0.01, cacheWritePer1M: 0.125, minCacheTokens: 512, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "gemini-4-carbon", provider: "Google", name: "Gemini 4 Carbon", size: "flagship", inputPer1M: 4, outputPer1M: 20, cacheReadPer1M: 0.2, cacheWritePer1M: null, minCacheTokens: 4096, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "gemini-4-neon", provider: "Google", name: "Gemini 4 Neon", size: "mid", inputPer1M: 3, outputPer1M: 15, cacheReadPer1M: 0.15, cacheWritePer1M: null, minCacheTokens: 4096, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "gemini-3.5-flash-lite", provider: "Google", name: "Gemini 3.5 Flash-Lite", size: "small", inputPer1M: 0.3, outputPer1M: 2.5, cacheReadPer1M: 0.03, cacheWritePer1M: null, minCacheTokens: 4096, batchDiscount: 0.5, batchStacksWithCache: true },
  { id: "mistral-large-4-0", provider: "Mistral", name: "Mistral Large 4", size: "flagship", inputPer1M: 0.7, outputPer1M: 2.1, cacheReadPer1M: 0.07, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0.5, batchStacksWithCache: false },
  { id: "mistral-small-4-0-26-03", provider: "Mistral", name: "Mistral Small 4", size: "mid", inputPer1M: 0.15, outputPer1M: 0.6, cacheReadPer1M: null, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0.5, batchStacksWithCache: false },
  { id: "ministral-3-3b-25-12", provider: "Mistral", name: "Ministral 3 3B", size: "small", inputPer1M: 0.1, outputPer1M: 0.1, cacheReadPer1M: null, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0.5, batchStacksWithCache: false },
  { id: "deepseek-v4-pro", provider: "DeepSeek", name: "DeepSeek V4 Pro", size: "flagship", inputPer1M: 1.32, outputPer1M: 3.96, cacheReadPer1M: 0.044, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0, batchStacksWithCache: false },
  { id: "deepseek-flash", provider: "DeepSeek", name: "DeepSeek Flash", size: "small", inputPer1M: 0.3, outputPer1M: 1.2, cacheReadPer1M: 0.006, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0, batchStacksWithCache: false },
  { id: "qwen4-max", provider: "Together (Qwen)", name: "Qwen4 Max", size: "flagship", inputPer1M: 1.5, outputPer1M: 4.5, cacheReadPer1M: 0.075, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0, batchStacksWithCache: false },
  { id: "qwen3-6-plus", provider: "Together (Qwen)", name: "Qwen3.6 Plus", size: "mid", inputPer1M: 0.5, outputPer1M: 3, cacheReadPer1M: null, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0, batchStacksWithCache: false },
  { id: "qwen3-8-flash", provider: "Together (Qwen)", name: "Qwen3.8 Flash", size: "small", inputPer1M: 0.15, outputPer1M: 0.47, cacheReadPer1M: null, cacheWritePer1M: null, minCacheTokens: 0, batchDiscount: 0, batchStacksWithCache: false },
];

export const CATALOG: Model[] = priced.map((m) => ({ ...m, tiers: TIERS[m.id] }));
