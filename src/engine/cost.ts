import type { Model, Slice, WorkloadLine } from "./types";

/** Share of the cached prefix that hits the cache; the rest pays the write price. */
export const CACHE_HIT_RATE = 0.9;
/** Meterline's flat committed-capacity discount. */
export const COMMITTED_DISCOUNT = 0.2;

const M = 1_000_000;

function perRequestCosts(model: Model, line: WorkloadLine, cache: boolean) {
  const prefix = line.inputTokens * line.prefixShare;
  const rest = line.inputTokens - prefix;
  const output = (line.outputTokens * model.outputPer1M) / M;
  const plain = (line.inputTokens * model.inputPer1M) / M + output;
  const canCache =
    cache &&
    model.cacheReadPer1M !== null &&
    prefix > 0 &&
    prefix >= model.minCacheTokens;
  if (!canCache) return { plain, cached: plain };
  const read = model.cacheReadPer1M as number;
  const write = model.cacheWritePer1M ?? model.inputPer1M;
  const prefixCost =
    (prefix * (CACHE_HIT_RATE * read + (1 - CACHE_HIT_RATE) * write)) / M;
  return { plain, cached: (rest * model.inputPer1M) / M + prefixCost + output };
}

/** Monthly cost of one slice of a line. */
export function sliceCost(
  model: Model,
  line: WorkloadLine,
  slice: Slice,
): number {
  const { plain, cached } = perRequestCosts(model, line, slice.cache);
  const full = slice.cache ? cached : plain;
  let batched = full;
  if (slice.batch && model.batchDiscount > 0) {
    const batchOnPlain = plain * (1 - model.batchDiscount);
    batched =
      slice.cache && model.batchStacksWithCache
        ? cached * (1 - model.batchDiscount)
        : Math.min(full, batchOnPlain);
  }
  const waitable = slice.batch ? line.batchShare : 0;
  const perRequest = (1 - waitable) * full + waitable * batched;
  return perRequest * line.requestsPerMonth * slice.share;
}

export function slicesCost(
  models: Map<string, Model>,
  line: WorkloadLine,
  slices: Slice[],
): number {
  return slices.reduce((sum, s) => {
    const model = models.get(s.modelId);
    if (!model) throw new Error(`Unknown model id: ${s.modelId}`);
    return sum + sliceCost(model, line, s);
  }, 0);
}
