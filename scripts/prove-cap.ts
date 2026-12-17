// Fires many concurrent reservations at a scaled-down cap and prints the total.
// Usage: DATABASE_URL=... npx tsx scripts/prove-cap.ts
import postgres from "postgres";
import { closeDb, reserve } from "../src/intake/spend";

const CAP = 5;
const EST = 0.25; // 100 callers x 0.25 = 25 USD asked for; only 20 may fit under the 5 USD cap.
const CALLERS = 100;

async function main() {
  const sql = postgres(process.env.DATABASE_URL as string);
  await sql`delete from llm_spend`;
  const results = await Promise.all(Array.from({ length: CALLERS }, () => reserve(EST, CAP)));
  const granted = results.filter(Boolean).length;
  const [row] = await sql`select usd from llm_spend`;
  console.log(`callers=${CALLERS} each asks ${EST} cap=${CAP}`);
  console.log(`granted=${granted} refused=${CALLERS - granted} recorded_total=${row.usd}`);
  const ok = Number(row.usd) <= CAP && granted * EST === Number(row.usd);
  console.log(ok ? "PASS: spend never exceeded the cap" : "FAIL");
  await sql.end();
  await closeDb();
  process.exit(ok ? 0 : 1);
}
main();
