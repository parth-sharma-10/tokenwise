import { INTAKE_MODEL, MAX_OUTPUT_TOKENS, SYSTEM_PROMPT } from "@/intake/prompt";
import { MAX_INPUT_CHARS, parseIntake, type FallbackReason } from "@/intake/schema";
import { EST_CALL_USD, reserve, settle, withinRateLimit } from "@/intake/spend";

const TIMEOUT_MS = 8000;
// Haiku 5.5 list price, USD per token. See PRICING_SOURCES.md.
const IN_USD = 0.1 / 1e6;
const OUT_USD = 0.5 / 1e6;

const fallback = (reason: FallbackReason, status = 200) =>
  Response.json({ ok: false, reason }, { status });

async function callModel(text: string): Promise<
  { raw: string; usd: number } | { reason: FallbackReason }
> {
  const base = process.env.ANTHROPIC_BASE_URL ?? "https://api.anthropic.com";
  try {
    const res = await fetch(`${base}/v1/messages`, {
      method: "POST",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: INTAKE_MODEL,
        max_tokens: MAX_OUTPUT_TOKENS,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: text }],
      }),
    });
    if (!res.ok) return { reason: "unavailable" };
    const body = await res.json();
    const usd =
      (body.usage?.input_tokens ?? 0) * IN_USD + (body.usage?.output_tokens ?? 0) * OUT_USD;
    return { raw: String(body.content?.[0]?.text ?? ""), usd };
  } catch (e) {
    const timedOut = e instanceof DOMException && e.name === "TimeoutError";
    return { reason: timedOut ? "timeout" : "network_error" };
  }
}

export async function POST(req: Request) {
  const { text } = (await req.json().catch(() => ({}))) as { text?: unknown };
  if (typeof text !== "string" || !text.trim()) return fallback("invalid_json", 400);
  if (text.length > MAX_INPUT_CHARS) return fallback("too_long", 400);

  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
    if (!(await withinRateLimit(ip))) return fallback("rate_limit", 429);
    if (!(await reserve())) return fallback("daily_cap");
  } catch {
    return fallback("unavailable");
  }

  const out = await callModel(text);
  // Refund the unused part of the estimate.
  // A timeout may still have been billed, so it keeps the whole estimate.
  const actual = "raw" in out ? Math.min(out.usd, EST_CALL_USD) : out.reason === "timeout" ? EST_CALL_USD : 0;
  await settle(EST_CALL_USD, actual).catch(() => {});
  if ("reason" in out) return fallback(out.reason);

  const result = parseIntake(out.raw);
  return result.ok ? Response.json(result) : fallback(result.failure);
}
