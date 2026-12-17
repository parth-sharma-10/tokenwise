import { createHash } from "node:crypto";
import postgres from "postgres";

/** Hard daily ceiling for LLM spend, in USD. */
export const DAILY_CAP_USD = 5;
/** Worst-case cost of one intake call: ~2.5k input and 800 output tokens on Haiku 5.5, rounded up. */
export const EST_CALL_USD = 0.002;
export const RATE_MAX = 10;
export const RATE_WINDOW_MS = 60 * 60 * 1000;

let client: postgres.Sql | null = null;
function sql(): postgres.Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  client ??= postgres(url, { max: 5, prepare: false });
  return client;
}

const today = () => new Date().toISOString().slice(0, 10);

export async function reserve(est = EST_CALL_USD, cap = DAILY_CAP_USD): Promise<boolean> {
  const [row] = await sql()`select reserve_spend(${today()}::date, ${est}, ${cap}) as ok`;
  return row.ok as boolean;
}

export async function settle(est: number, actual: number): Promise<void> {
  await sql()`select settle_spend(${today()}::date, ${est}, ${actual})`;
}

export async function withinRateLimit(ip: string): Promise<boolean> {
  const salt = process.env.IP_HASH_SALT ?? "";
  const hash = createHash("sha256").update(salt + ip).digest("hex");
  const window = new Date(Math.floor(Date.now() / RATE_WINDOW_MS) * RATE_WINDOW_MS);
  const [row] = await sql()`select take_rate_slot(${hash}, ${window}, ${RATE_MAX}) as ok`;
  return row.ok as boolean;
}

export async function closeDb(): Promise<void> {
  await client?.end();
  client = null;
}
