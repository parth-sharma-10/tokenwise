import type { Quality, TaskType, WorkloadLine } from "@/engine/types";

export const TASKS: { value: TaskType; label: string }[] = [
  { value: "chat", label: "Chat" },
  { value: "classification", label: "Classification / extraction" },
  { value: "summarisation", label: "Summarisation" },
  { value: "code", label: "Code generation" },
  { value: "rag", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / multi-step" },
];

export const QUALITIES: { value: Quality; label: string }[] = [
  { value: "frontier", label: "Must stay frontier" },
  { value: "good_enough", label: "Good enough is fine" },
  { value: "cheapest", label: "Cheapest that works" },
];

export const newLine = (): WorkloadLine => ({
  id: crypto.randomUUID(),
  modelId: "gpt-6.3-astra",
  requestsPerMonth: 40_000,
  inputTokens: 1500,
  outputTokens: 300,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0.6,
  batchShare: 0,
});

export const STORAGE_KEY = "tokenwise.workload.v1";
