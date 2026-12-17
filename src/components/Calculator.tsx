"use client";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { CATALOG } from "@/catalog/prices";
import { optimise } from "@/engine/optimise";
import type { WorkloadLine } from "@/engine/types";
import { STORAGE_KEY, newLine } from "@/lib/workload";
import { IntakePanel } from "./IntakePanel";
import { Results } from "./Results";
import { WorkloadForm } from "./WorkloadForm";

function loadSaved(): WorkloadLine[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? (JSON.parse(saved) as WorkloadLine[]) : [];
    return parsed.length ? parsed : [newLine()];
  } catch {
    return [newLine()];
  }
}

const noop = () => () => {};

/** Renders only on the client so saved state can seed the form without a hydration mismatch. */
export function Calculator() {
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  return isClient ? <CalculatorInner /> : <p>Loading your saved workload…</p>;
}

function CalculatorInner() {
  const [lines, setLines] = useState<WorkloadLine[]>(loadSaved);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const report = useMemo(
    () => (shown ? optimise(CATALOG, lines) : null),
    [shown, lines],
  );

  return (
    <div className="space-y-10">
      <IntakePanel
        onAccept={(l) => {
          setLines(l);
          setShown(false);
        }}
      />
      <WorkloadForm lines={lines} onChange={setLines} />
      <button
        type="button"
        onClick={() => setShown(true)}
        className="rounded-md bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-900"
      >
        Show my savings
      </button>
      {report && <Results report={report} />}
    </div>
  );
}
