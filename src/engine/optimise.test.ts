import { describe, expect, it } from "vitest";
import { slicesCost } from "./cost";
import { indexModels, optimise, optimiseLine } from "./optimise";
import type { Model, WorkloadLine } from "./types";

// Synthetic prices: tests prove engine logic, not real provider pricing.
const t = (n: 1 | 2 | 3 | 4) => ({
  chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n,
});
const model = (o: Partial<Model> & Pick<Model, "id">): Model => ({
  provider: "acme", name: o.id, size: "mid",
  inputPer1M: 10, outputPer1M: 30,
  cacheReadPer1M: 1, cacheWritePer1M: 12.5, minCacheTokens: 0,
  batchDiscount: 0.5, batchStacksWithCache: false,
  tiers: t(1), ...o,
});
const big = model({ id: "acme-big", size: "flagship", inputPer1M: 10, outputPer1M: 30 });
const small = model({
  id: "acme-small", size: "small", inputPer1M: 0.5, outputPer1M: 1.5,
  cacheReadPer1M: 0.05, cacheWritePer1M: 0.6, tiers: t(3),
});
const rival = model({
  id: "rival-mid", provider: "rival", inputPer1M: 3, outputPer1M: 9,
  cacheReadPer1M: null, cacheWritePer1M: null, batchDiscount: 0, tiers: t(2),
});
const catalog = [big, small, rival];
const line = (o: Partial<WorkloadLine> = {}): WorkloadLine => ({
  id: "l1", modelId: "acme-big", requestsPerMonth: 100_000,
  inputTokens: 1000, outputTokens: 200, task: "chat", quality: "frontier",
  prefixShare: 0, batchShare: 0, ...o,
});

describe("current cost", () => {
  it("is requests x tokens x published price", () => {
    const r = optimiseLine(catalog, line());
    // 100k * (1000*10 + 200*30)/1M = 1600
    expect(r.currentCost).toBeCloseTo(1600, 6);
  });
});

describe("downgrade", () => {
  it("respects the quality floor: frontier never drops below tier 1", () => {
    const r = optimiseLine(catalog, line({ quality: "frontier" }));
    expect(r.downgradedTo).toBeNull();
  });
  it("moves to the cheapest model that meets 'good enough'", () => {
    const r = optimiseLine(catalog, line({ quality: "good_enough" }));
    expect(r.downgradedTo).toBe("rival-mid");
  });
  it("never recommends a tier-4 model for the task", () => {
    const bad = model({ id: "bad", inputPer1M: 0.01, outputPer1M: 0.01, tiers: t(4) });
    const r = optimiseLine([...catalog, bad], line({ quality: "cheapest" }));
    expect(r.options.map((o) => o.modelId)).not.toContain("bad");
  });
});

describe("levers do not double count", () => {
  const busy = line({ quality: "good_enough", prefixShare: 0.6, batchShare: 0.5 });

  it("lever savings telescope to total savings", () => {
    const r = optimiseLine(catalog, busy);
    const sum = Object.values(r.levers).reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(r.currentCost - r.optimisedCost, 9);
  });

  it("gives no caching saving once the cached model is replaced", () => {
    // rival-mid has no cache pricing, so a downgrade to it leaves caching nothing to save.
    const r = optimiseLine([big, rival], { ...busy, routedShare: 0 } as WorkloadLine);
    expect(r.downgradedTo).toBe("rival-mid");
    expect(r.levers.caching).toBe(0);
  });

  it("matches an independent direct computation of the final state", () => {
    const r = optimiseLine([big, small], line({ prefixShare: 0.6, batchShare: 0.5 }));
    const models = indexModels([big, small]);
    const direct = slicesCost(models, line({ prefixShare: 0.6, batchShare: 0.5 }), [
      { modelId: "acme-small", share: 0.2, cache: true, batch: true },
      { modelId: "acme-big", share: 0.8, cache: true, batch: true },
    ]);
    expect(r.optimisedCost).toBeCloseTo(direct, 9);
  });

  it("batch does not stack with cache unless the provider says so", () => {
    const only = [big];
    const l = line({ prefixShare: 0.8, batchShare: 1 });
    const noStack = optimiseLine(only, l).optimisedCost;
    const stack = optimiseLine([{ ...big, batchStacksWithCache: true }], l).optimisedCost;
    expect(stack).toBeLessThan(noStack);
  });

  it("optimised cost is never above current cost", () => {
    const r = optimise(catalog, [busy, line({ task: "agentic" })]);
    expect(r.optimisedMonthly).toBeLessThanOrEqual(r.currentMonthly);
  });
});

describe("cache minimum", () => {
  it("gives no caching saving when the prefix is shorter than the model minimum", () => {
    const strict = { ...big, minCacheTokens: 1024 };
    const r = optimiseLine([strict], line({ prefixShare: 0.5 })); // 500-token prefix
    expect(r.levers.caching).toBe(0);
  });
});

describe("honesty and committed scenario", () => {
  it("reports ~zero savings when nothing cheaper qualifies", () => {
    const r = optimiseLine([big], line());
    expect(r.currentCost - r.optimisedCost).toBeLessThan(0.005);
    expect(r.reason).toMatch(/already efficient/i);
  });
  it("committed capacity is a flat 20% on top, reported separately", () => {
    const r = optimise(catalog, [line({ quality: "good_enough" })]);
    expect(r.committedMonthly).toBeCloseTo(r.optimisedMonthly * 0.8, 9);
    expect(r.monthlySavings).toBeCloseTo(r.currentMonthly - r.optimisedMonthly, 9);
  });
});
