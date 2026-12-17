import { CATALOG } from "@/catalog/prices";
import type { LeverName, Report } from "@/engine/types";
import { money } from "@/lib/format";

const LEVER_LABEL: Record<LeverName, string> = {
  downgrade: "Model downgrade",
  routing: "Routing",
  caching: "Prompt caching",
  batch: "Batch pricing",
};
const name = (id: string) => CATALOG.find((m) => m.id === id)?.name ?? id;

export function Results({ report }: { report: Report }) {
  const maxLever = Math.max(...Object.values(report.levers), 0.0001);
  const tiny = report.monthlySavings < 50;
  return (
    <section aria-labelledby="results-h" className="space-y-8">
      <h2 id="results-h" className="text-2xl font-semibold">
        Your estimate
      </h2>
      <dl className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-stone-900 p-5 text-stone-50">
          <dt className="text-sm text-stone-200">Spend today</dt>
          <dd className="text-3xl font-bold">
            {money(report.currentMonthly)}
            <span className="text-base font-normal">/mo</span>
          </dd>
        </div>
        <div className="rounded-xl bg-emerald-800 p-5 text-white">
          <dt className="text-sm text-emerald-50">Optimised</dt>
          <dd className="text-3xl font-bold">
            {money(report.optimisedMonthly)}
            <span className="text-base font-normal">/mo</span>
          </dd>
        </div>
        <div className="rounded-xl bg-amber-300 p-5 text-stone-900">
          <dt className="text-sm">Annual savings</dt>
          <dd className="text-3xl font-bold">{money(report.annualSavings)}</dd>
        </div>
      </dl>
      {tiny && (
        <p className="rounded-md border border-stone-400 bg-white p-4">
          Your setup is already close to efficient: we found{" "}
          {money(report.monthlySavings)}/month at your quality bar. We won&apos;t
          invent more.
        </p>
      )}
      <div>
        <h3 className="mb-3 text-lg font-semibold">Where the savings come from</h3>
        <ul className="space-y-2">
          {(Object.keys(LEVER_LABEL) as LeverName[]).map((k) => (
            <li
              key={k}
              className="grid grid-cols-[8rem_1fr_6rem] items-center gap-3 text-sm"
            >
              <span>{LEVER_LABEL[k]}</span>
              <span className="h-4 rounded bg-stone-200">
                <span
                  className="block h-4 rounded bg-emerald-800"
                  style={{ width: `${(report.levers[k] / maxLever) * 100}%` }}
                />
              </span>
              <span className="text-right tabular-nums">{money(report.levers[k])}/mo</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-stone-700">
          Applied in this order: downgrade, routing, caching, batch. Each is priced on
          what the previous one left, so nothing is counted twice. Meterline&apos;s
          committed capacity (flat 20% off list) would take the optimised figure to{" "}
          {money(report.committedMonthly)}/mo, an extra{" "}
          {money(report.committedExtraMonthly)}/mo.
        </p>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-semibold">By line</h3>
        <p className="mb-3 text-sm text-stone-700">
          Prices are published list prices. Quality tiers are approximate: they are our
          judgment, backed by one benchmark per cell at best, not a measurement of your
          task.{" "}
          <a
            className="underline"
            href="https://github.com/parth-sharma-10/tokenwise/blob/main/MODEL_TIERS.md"
          >
            See the evidence and gaps
          </a>
          .
        </p>
        <ul className="space-y-3">
          {report.lines.map((r, i) => (
            <li key={r.lineId} className="rounded-xl border border-stone-300 bg-white p-4">
              <p className="font-medium">
                Line {i + 1}: {money(r.currentCost)} to {money(r.optimisedCost)} per month
              </p>
              <p className="text-stone-800">{r.reason}</p>
              <p className="mt-2 text-sm text-stone-700">
                Top options:{" "}
                {r.options
                  .map((o) => `${name(o.modelId)} (${money(o.monthlyCost)}/mo, tier ${o.tier})`)
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
