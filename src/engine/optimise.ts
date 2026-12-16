import { COMMITTED_DISCOUNT, slicesCost } from "./cost";
import type {
  LeverName,
  LineResult,
  Model,
  ModelOption,
  Quality,
  Report,
  Slice,
  TaskType,
  Tier,
  WorkloadLine,
} from "./types";

/** Worst acceptable tier per quality requirement (1 = frontier). */
export const TIER_FLOOR: Record<Quality, Tier> = {
  frontier: 1,
  good_enough: 2,
  cheapest: 3,
};

/** Assumed share of requests that are easy enough for the small model. */
export const ROUTING_SPLIT: Record<TaskType, number> = {
  classification: 0.7,
  summarisation: 0.5,
  chat: 0.4,
  rag: 0.3,
  code: 0.2,
  agentic: 0.1,
};
/** Frontier-required lines route only half as much traffic. */
export const FRONTIER_ROUTING_FACTOR = 0.5;

const LEVERS: LeverName[] = ["downgrade", "routing", "caching", "batch"];

export function indexModels(models: Model[]): Map<string, Model> {
  return new Map(models.map((m) => [m.id, m]));
}

const whole = (modelId: string, cache = false, batch = false): Slice[] => [
  { modelId, share: 1, cache, batch },
];

function eligible(models: Model[], line: WorkloadLine): Model[] {
  const floor = TIER_FLOOR[line.quality];
  return models.filter((m) => m.tiers[line.task] <= floor);
}

function rank(models: Map<string, Model>, line: WorkloadLine, ms: Model[]) {
  return ms
    .map((m) => ({
      model: m,
      cost: slicesCost(models, line, whole(m.id)),
    }))
    .sort((a, b) => a.cost - b.cost || a.model.id.localeCompare(b.model.id));
}

function pickDowngrade(
  models: Map<string, Model>,
  all: Model[],
  line: WorkloadLine,
  currentCost: number,
): Model | null {
  const best = rank(models, line, eligible(all, line))[0];
  if (!best || best.model.id === line.modelId) return null;
  return best.cost < currentCost ? best.model : null;
}

function pickRouteTarget(
  models: Map<string, Model>,
  all: Model[],
  line: WorkloadLine,
  mainId: string,
): Model | null {
  const main = models.get(mainId) as Model;
  const candidates = all.filter(
    (m) =>
      m.provider === main.provider &&
      m.id !== mainId &&
      m.tiers[line.task] <= 3,
  );
  const best = rank(models, line, candidates)[0];
  if (!best) return null;
  return best.cost < slicesCost(models, line, whole(mainId)) ? best.model : null;
}

function routedSlices(mainId: string, smallId: string, share: number): Slice[] {
  return [
    { modelId: smallId, share, cache: false, batch: false },
    { modelId: mainId, share: 1 - share, cache: false, batch: false },
  ];
}

function withFlag(slices: Slice[], flag: "cache" | "batch"): Slice[] {
  return slices.map((s) => ({ ...s, [flag]: true }));
}

function reasonFor(r: Omit<LineResult, "reason">, line: WorkloadLine): string {
  if (r.currentCost - r.optimisedCost < 0.005)
    return "Already efficient: no cheaper option meets your quality bar.";
  const parts: string[] = [];
  if (r.downgradedTo) parts.push(`move to ${r.downgradedTo}`);
  if (r.routedTo)
    parts.push(
      `route ${Math.round(r.routedShare * 100)}% of easy requests to ${r.routedTo}`,
    );
  if (r.levers.caching > 0)
    parts.push(`cache the ${Math.round(line.prefixShare * 100)}% repeated prefix`);
  if (r.levers.batch > 0)
    parts.push(`batch the ${Math.round(line.batchShare * 100)}% that can wait`);
  return `${parts[0].charAt(0).toUpperCase()}${parts[0].slice(1)}${parts
    .slice(1)
    .map((p) => `, ${p}`)
    .join("")}.`;
}

/** Applies levers in order: downgrade, routing, caching, batch. */
export function optimiseLine(all: Model[], line: WorkloadLine): LineResult {
  const models = indexModels(all);
  if (!models.has(line.modelId)) throw new Error(`Unknown model: ${line.modelId}`);
  const cost = (s: Slice[]) => slicesCost(models, line, s);

  const currentCost = cost(whole(line.modelId));
  const down = pickDowngrade(models, all, line, currentCost);
  const mainId = down ? down.id : line.modelId;
  const afterDowngrade = cost(whole(mainId));

  const target = pickRouteTarget(models, all, line, mainId);
  const factor = line.quality === "frontier" ? FRONTIER_ROUTING_FACTOR : 1;
  const routedShare = target ? ROUTING_SPLIT[line.task] * factor : 0;
  const base = target ? routedSlices(mainId, target.id, routedShare) : whole(mainId);
  const afterRouting = cost(base);

  const cached = withFlag(base, "cache");
  const afterCaching = Math.min(afterRouting, cost(cached));
  const stage3 = afterCaching < afterRouting ? cached : base;
  const batched = withFlag(stage3, "batch");
  const afterBatch = Math.min(afterCaching, cost(batched));

  const levers: Record<LeverName, number> = {
    downgrade: currentCost - afterDowngrade,
    routing: afterDowngrade - afterRouting,
    caching: afterRouting - afterCaching,
    batch: afterCaching - afterBatch,
  };
  const partial = {
    lineId: line.id,
    currentCost,
    optimisedCost: afterBatch,
    levers,
    downgradedTo: down ? down.name : null,
    routedTo: target && routedShare > 0 ? target.name : null,
    routedShare,
    options: topOptions(models, all, line),
  };
  return { ...partial, reason: reasonFor(partial, line) };
}

function topOptions(
  models: Map<string, Model>,
  all: Model[],
  line: WorkloadLine,
): ModelOption[] {
  const full = (m: Model) =>
    slicesCost(models, line, [{ modelId: m.id, share: 1, cache: true, batch: true }]);
  return eligible(all, line)
    .map((m) => ({ modelId: m.id, monthlyCost: full(m), tier: m.tiers[line.task] }))
    .sort((a, b) => a.monthlyCost - b.monthlyCost || a.modelId.localeCompare(b.modelId))
    .slice(0, 3);
}

export function optimise(all: Model[], lines: WorkloadLine[]): Report {
  const results = lines.map((l) => optimiseLine(all, l));
  const sum = (f: (r: LineResult) => number) => results.reduce((a, r) => a + f(r), 0);
  const currentMonthly = sum((r) => r.currentCost);
  const optimisedMonthly = sum((r) => r.optimisedCost);
  const levers = Object.fromEntries(
    LEVERS.map((k) => [k, sum((r) => r.levers[k])]),
  ) as Record<LeverName, number>;
  return {
    lines: results,
    currentMonthly,
    optimisedMonthly,
    monthlySavings: currentMonthly - optimisedMonthly,
    annualSavings: (currentMonthly - optimisedMonthly) * 12,
    levers,
    committedMonthly: optimisedMonthly * (1 - COMMITTED_DISCOUNT),
    committedExtraMonthly: optimisedMonthly * COMMITTED_DISCOUNT,
  };
}
