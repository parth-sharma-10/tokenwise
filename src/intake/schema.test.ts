import { describe, expect, it } from "vitest";
import { parseIntake } from "./schema";

const f = (value: unknown, source = "stated") => ({ value, source });
const good = (over: Record<string, unknown> = {}) =>
  JSON.stringify({
    lines: [
      {
        modelId: f("gpt-6.3-astra"),
        requestsPerMonth: f(60000, "inferred"),
        inputTokens: f(1500),
        outputTokens: f(300),
        task: f("chat"),
        quality: f("good_enough", "inferred"),
        prefixShare: f(0.6, "inferred"),
        batchShare: f(0, "inferred"),
        ...over,
      },
    ],
  });

describe("LLM output validation", () => {
  it("accepts a well-formed answer and keeps the stated/inferred marks", () => {
    const r = parseIntake(good());
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.lines[0].requestsPerMonth.source).toBe("inferred");
  });

  it("accepts a null model (user did not name one) and a fenced answer", () => {
    expect(parseIntake("```json\n" + good({ modelId: f(null, "inferred") }) + "\n```").ok).toBe(true);
  });

  it("rejects text that is not JSON", () => {
    expect(parseIntake("Sure! Here you go: {")).toMatchObject({ ok: false, failure: "invalid_json" });
  });

  it("rejects out-of-range or wrong-typed fields", () => {
    expect(parseIntake(good({ prefixShare: f(1.7) }))).toMatchObject({ failure: "schema_failure" });
    expect(parseIntake(good({ requestsPerMonth: f("lots") }))).toMatchObject({ failure: "schema_failure" });
    expect(parseIntake(good({ task: f("poetry") }))).toMatchObject({ failure: "schema_failure" });
  });

  it("rejects a model that is not in the catalog", () => {
    expect(parseIntake(good({ modelId: f("gpt-9-ultra") }))).toMatchObject({
      ok: false,
      failure: "model_not_in_catalog",
    });
  });
});
