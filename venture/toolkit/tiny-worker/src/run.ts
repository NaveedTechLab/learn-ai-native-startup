// One real run. Writes trace.json (what ran and what it cost) and the raw answers as a test fixture.
import { writeFileSync } from "node:fs";
import { callGemini, MODEL, type RawAnswer } from "./model.ts";
import { CAPS, runWorker } from "./worker.ts";

const task =
  "Write a LinkedIn post of at most 120 words for Cedar Lane Software. Topic: why small clinics lose patients when booking is only by phone.";

const recorded: RawAnswer[] = [];
const result = await runWorker(task, async (messages) => {
  const raw = await callGemini(messages);
  recorded.push(raw);
  return raw;
});

const root = new URL("../", import.meta.url);
writeFileSync(new URL("trace.json", root), JSON.stringify({ model: MODEL, ranAt: new Date().toISOString(), caps: CAPS, task, ...result }, null, 2) + "\n");
if (result.stopped === "answered")
  writeFileSync(new URL("fixtures/recorded-run.json", root), JSON.stringify({ model: MODEL, task, answers: recorded }, null, 2) + "\n");

console.table(result.calls.map((c) => ({ ...c, toolsRequested: c.toolsRequested.map((t) => t.name).join(", ") || "none" })));
console.log(`Stopped: ${result.stopped} · cost at paid price: $${result.totalCostUsd.toFixed(6)}\n\n${result.answer ?? "(no answer)"}`);
