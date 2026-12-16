"use client";
import { CATALOG } from "@/catalog/prices";
import type { Quality, TaskType, WorkloadLine } from "@/engine/types";
import { QUALITIES, TASKS, newLine } from "@/lib/workload";

interface Props {
  lines: WorkloadLine[];
  onChange: (lines: WorkloadLine[]) => void;
}

const field =
  "w-full rounded-md border border-stone-400 bg-white px-3 py-2 text-stone-900";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
  max?: number;
  hint?: string;
}

function NumberField(p: NumberFieldProps) {
  return (
    <label className="block text-sm font-medium text-stone-800">
      {p.label}
      <div className="mt-1 flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          max={p.max}
          value={Number.isFinite(p.value) ? p.value : ""}
          onChange={(e) => p.onChange(Math.max(0, Number(e.target.value)))}
          className={field}
        />
        {p.suffix && <span className="text-sm text-stone-600">{p.suffix}</span>}
      </div>
      {p.hint && (
        <span className="mt-1 block text-xs font-normal text-stone-600">{p.hint}</span>
      )}
    </label>
  );
}

export function WorkloadForm({ lines, onChange }: Props) {
  const update = (id: string, patch: Partial<WorkloadLine>) =>
    onChange(lines.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const providers = [...new Set(CATALOG.map((m) => m.provider))];

  return (
    <div className="space-y-6">
      {lines.map((l, i) => (
        <fieldset
          key={l.id}
          className="rounded-xl border border-stone-300 bg-white p-5 shadow-sm"
        >
          <legend className="px-2 text-sm font-semibold text-stone-800">
            Workload line {i + 1}
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-stone-800">
              Current model
              <select
                className={`${field} mt-1`}
                value={l.modelId}
                onChange={(e) => update(l.id, { modelId: e.target.value })}
              >
                {providers.map((p) => (
                  <optgroup key={p} label={p}>
                    {CATALOG.filter((m) => m.provider === p).map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-stone-800">
              Task type
              <select
                className={`${field} mt-1`}
                value={l.task}
                onChange={(e) => update(l.id, { task: e.target.value as TaskType })}
              >
                {TASKS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <NumberField
              label="Requests per month"
              value={l.requestsPerMonth}
              onChange={(n) => update(l.id, { requestsPerMonth: n })}
            />
            <label className="block text-sm font-medium text-stone-800">
              Quality requirement
              <select
                className={`${field} mt-1`}
                value={l.quality}
                onChange={(e) => update(l.id, { quality: e.target.value as Quality })}
              >
                {QUALITIES.map((q) => (
                  <option key={q.value} value={q.value}>
                    {q.label}
                  </option>
                ))}
              </select>
            </label>
            <NumberField
              label="Average input tokens per request"
              value={l.inputTokens}
              onChange={(n) => update(l.id, { inputTokens: n })}
            />
            <NumberField
              label="Average output tokens per request"
              value={l.outputTokens}
              onChange={(n) => update(l.id, { outputTokens: n })}
              hint="Include thinking tokens; they are billed as output."
            />
            <NumberField
              label="Repeated prefix (system prompt, shared context)"
              suffix="% of input"
              max={100}
              value={Math.round(l.prefixShare * 100)}
              onChange={(n) => update(l.id, { prefixShare: Math.min(n, 100) / 100 })}
            />
            <NumberField
              label="Requests that can wait up to 24 hours"
              suffix="% of requests"
              max={100}
              value={Math.round(l.batchShare * 100)}
              onChange={(n) => update(l.id, { batchShare: Math.min(n, 100) / 100 })}
            />
          </div>
          {lines.length > 1 && (
            <button
              type="button"
              className="mt-4 text-sm text-red-800 underline"
              onClick={() => onChange(lines.filter((x) => x.id !== l.id))}
            >
              Remove line {i + 1}
            </button>
          )}
        </fieldset>
      ))}
      <button
        type="button"
        className="rounded-md border border-stone-500 px-4 py-2 text-sm font-medium text-stone-900 hover:bg-stone-100"
        onClick={() => onChange([...lines, newLine()])}
      >
        + Add another line
      </button>
    </div>
  );
}
