import { z } from "zod";
import { CATALOG } from "../catalog/prices";
import type { Quality, TaskType, WorkloadLine } from "../engine/types";

export const MAX_INPUT_CHARS = 1500;

const source = z.enum(["stated", "inferred"]);
const field = <T extends z.ZodTypeAny>(value: T) => z.object({ value, source });

const line = z.object({
  modelId: field(z.string().nullable()),
  requestsPerMonth: field(z.number().int().positive().max(1e10)),
  inputTokens: field(z.number().int().positive().max(2_000_000)),
  outputTokens: field(z.number().int().nonnegative().max(500_000)),
  task: field(z.enum(["chat", "classification", "summarisation", "code", "rag", "agentic"])),
  quality: field(z.enum(["frontier", "good_enough", "cheapest"])),
  prefixShare: field(z.number().min(0).max(1)),
  batchShare: field(z.number().min(0).max(1)),
});

export const intakeSchema = z.object({ lines: z.array(line).min(1).max(5) });
export type IntakeLine = z.infer<typeof line>;

export type IntakeFailure =
  | "invalid_json"
  | "schema_failure"
  | "model_not_in_catalog";

export type IntakeResult =
  | { ok: true; lines: IntakeLine[] }
  | { ok: false; failure: IntakeFailure; detail: string };

const catalogIds = new Set(CATALOG.map((m) => m.id));

/** Validates raw model output. The model id must be a catalog id or null. */
export function parseIntake(raw: string): IntakeResult {
  let json: unknown;
  try {
    json = JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
  } catch {
    return { ok: false, failure: "invalid_json", detail: "Output was not valid JSON." };
  }
  const parsed = intakeSchema.safeParse(json);
  if (!parsed.success) {
    return { ok: false, failure: "schema_failure", detail: parsed.error.issues[0]?.message ?? "" };
  }
  const unknown = parsed.data.lines.find(
    (l) => l.modelId.value !== null && !catalogIds.has(l.modelId.value),
  );
  if (unknown) {
    return {
      ok: false,
      failure: "model_not_in_catalog",
      detail: `Model "${unknown.modelId.value}" is not in the catalog.`,
    };
  }
  return { ok: true, lines: parsed.data.lines };
}

export const FALLBACK_MESSAGE: Record<string, string> = {
  network_error: "The AI helper could not be reached.",
  timeout: "The AI helper took longer than 8 seconds.",
  invalid_json: "The AI helper returned something we could not read.",
  schema_failure: "The AI helper's answer did not match the expected shape.",
  model_not_in_catalog: "The AI helper named a model we have no price for.",
  daily_cap: "The AI helper has reached today's usage limit.",
  rate_limit: "You have used the AI helper too many times this hour.",
  too_long: `Describe your usage in ${MAX_INPUT_CHARS} characters or fewer.`,
  unavailable: "The AI helper is not available right now.",
};

export type FallbackReason = keyof typeof FALLBACK_MESSAGE;

export const DEFAULTS: Record<string, number | string> = {
  requestsPerMonth: 10_000,
  inputTokens: 1000,
  outputTokens: 300,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0,
  batchShare: 0,
};

/** Converts an accepted intake line to a form line; a null model falls back to the cheapest-known default. */
export function toWorkloadLine(l: IntakeLine, id: string): WorkloadLine {
  return {
    id,
    modelId: l.modelId.value ?? "gpt-6.3-astra",
    requestsPerMonth: l.requestsPerMonth.value,
    inputTokens: l.inputTokens.value,
    outputTokens: l.outputTokens.value,
    task: l.task.value as TaskType,
    quality: l.quality.value as Quality,
    prefixShare: l.prefixShare.value,
    batchShare: l.batchShare.value,
  };
}
