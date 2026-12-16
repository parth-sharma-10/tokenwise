export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code"
  | "rag"
  | "agentic";

export type Quality = "frontier" | "good_enough" | "cheapest";

/** 1 frontier, 2 strong, 3 capable, 4 not recommended for this task. */
export type Tier = 1 | 2 | 3 | 4;

export interface Model {
  id: string;
  provider: string;
  name: string;
  size: "flagship" | "mid" | "small";
  /** USD per 1M tokens. */
  inputPer1M: number;
  outputPer1M: number;
  /** null when the provider has no prompt caching for this model. */
  cacheReadPer1M: number | null;
  cacheWritePer1M: number | null;
  /** Shortest cacheable prefix in tokens; caching is unavailable below it. */
  minCacheTokens: number;
  /** Fraction off for batch, 0 when no batch API. */
  batchDiscount: number;
  /** True only when the provider documents that batch and cache discounts combine. */
  batchStacksWithCache: boolean;
  tiers: Record<TaskType, Tier>;
}

export interface WorkloadLine {
  id: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  task: TaskType;
  quality: Quality;
  /** 0-1 share of input tokens that is a repeated prefix. */
  prefixShare: number;
  /** 0-1 share of requests that can wait up to 24 hours. */
  batchShare: number;
}

export type LeverName = "downgrade" | "routing" | "caching" | "batch";

export interface Slice {
  modelId: string;
  /** Fraction of the line's requests served by this model. */
  share: number;
  cache: boolean;
  batch: boolean;
}

export interface ModelOption {
  modelId: string;
  monthlyCost: number;
  tier: Tier;
}

export interface LineResult {
  lineId: string;
  currentCost: number;
  optimisedCost: number;
  levers: Record<LeverName, number>;
  downgradedTo: string | null;
  routedTo: string | null;
  routedShare: number;
  options: ModelOption[];
  reason: string;
}

export interface Report {
  lines: LineResult[];
  currentMonthly: number;
  optimisedMonthly: number;
  monthlySavings: number;
  annualSavings: number;
  levers: Record<LeverName, number>;
  /** Separate scenario: optimised spend with Meterline's flat discount. */
  committedMonthly: number;
  committedExtraMonthly: number;
}
