"use client";
import { useState } from "react";
import { FALLBACK_MESSAGE, MAX_INPUT_CHARS, toWorkloadLine, type IntakeLine } from "@/intake/schema";
import type { WorkloadLine } from "@/engine/types";

const FIELDS: [keyof IntakeLine, string][] = [
  ["modelId", "Model"],
  ["requestsPerMonth", "Requests/month"],
  ["inputTokens", "Input tokens"],
  ["outputTokens", "Output tokens"],
  ["task", "Task"],
  ["quality", "Quality"],
  ["prefixShare", "Repeated prefix"],
  ["batchShare", "Can wait 24h"],
];

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "failed"; reason: string }
  | { kind: "review"; lines: IntakeLine[] };

export function IntakePanel({ onAccept }: { onAccept: (lines: WorkloadLine[]) => void }) {
  const [text, setText] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function describe() {
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const body = await res.json();
      setState(
        body.ok ? { kind: "review", lines: body.lines } : { kind: "failed", reason: body.reason },
      );
    } catch {
      setState({ kind: "failed", reason: "network_error" });
    }
  }

  return (
    <section aria-labelledby="intake-h" className="space-y-3 rounded-xl border border-stone-300 bg-white p-5">
      <h2 id="intake-h" className="text-lg font-semibold">
        Describe your usage in plain English
      </h2>
      <label htmlFor="intake-text" className="block text-sm text-stone-700">
        Optional. An AI helper fills the form below; you review it before any cost is shown.
      </label>
      <textarea
        id="intake-text"
        value={text}
        maxLength={MAX_INPUT_CHARS}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className="w-full rounded-md border border-stone-400 p-2"
        placeholder="A support bot on GPT-6.3 Astra, about 2,000 chats a day, long fixed system prompt…"
      />
      <button
        type="button"
        disabled={!text.trim() || state.kind === "loading"}
        onClick={describe}
        className="rounded-md bg-stone-900 px-4 py-2 font-semibold text-white disabled:opacity-50"
      >
        {state.kind === "loading" ? "Reading…" : "Fill the form from this"}
      </button>
      {state.kind === "failed" && (
        <p role="alert" className="rounded-md border border-amber-600 bg-amber-50 p-3 text-sm">
          {FALLBACK_MESSAGE[state.reason] ?? FALLBACK_MESSAGE.unavailable} Fill in the form
          below by hand instead; nothing is lost.
        </p>
      )}
      {state.kind === "review" && (
        <div className="space-y-3">
          <p className="text-sm text-stone-700">
            Check these values. <strong>Inferred</strong> means the helper guessed it. Nothing
            is priced until you press &ldquo;Show my savings&rdquo;.
          </p>
          {state.lines.map((l, i) => (
            <dl key={i} className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-md bg-stone-100 p-3 text-sm sm:grid-cols-4">
              {FIELDS.map(([k, label]) => (
                <div key={k}>
                  <dt className="text-stone-700">{label}</dt>
                  <dd>
                    {String(l[k].value ?? "not stated (pick one)")}{" "}
                    {l[k].source === "inferred" && (
                      <span className="rounded bg-amber-200 px-1 text-xs text-stone-900">inferred</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ))}
          <button
            type="button"
            onClick={() => {
              onAccept(state.lines.map((l) => toWorkloadLine(l, crypto.randomUUID())));
              setState({ kind: "idle" });
            }}
            className="rounded-md bg-emerald-800 px-4 py-2 font-semibold text-white"
          >
            Load into the form to edit
          </button>
        </div>
      )}
    </section>
  );
}
