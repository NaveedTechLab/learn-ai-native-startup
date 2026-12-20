// The agent loop, by hand: call the model, run the tool it asks for, send the result back, repeat.
import { usageOf, type CallModel, type Message } from "./model.ts";
import { runTool } from "./tool.ts";

// The caps. Our code enforces them; the model can't argue with them. (See venture/docs/decision-log.md.)
export const CAPS = { maxTurns: 3, maxCostUsd: 0.05 };

export type TraceCall = {
  call: number;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  ms: number;
  finishReason: string;
  toolsRequested: { name: string; args: unknown }[];
};
export type RunResult = {
  stopped: "answered" | "turn_cap" | "cost_cap" | "no_usable_answer";
  answer: string | null;
  totalCostUsd: number;
  calls: TraceCall[];
};

export async function runWorker(task: string, callModel: CallModel, caps = CAPS): Promise<RunResult> {
  const messages: Message[] = [{ role: "user", parts: [{ text: task }] }];
  const calls: TraceCall[] = [];
  let totalCostUsd = 0;
  const stop = (stopped: RunResult["stopped"], answer: string | null = null): RunResult => ({ stopped, answer, totalCostUsd, calls });

  while (true) {
    // Both caps are checked BEFORE each call. A call's cost is known only afterwards,
    // so a run can pass the cost cap by at most one call.
    if (calls.length >= caps.maxTurns) return stop("turn_cap");
    if (totalCostUsd >= caps.maxCostUsd) return stop("cost_cap");

    const started = Date.now();
    const raw = await callModel(messages);
    const usage = usageOf(raw);
    totalCostUsd += usage.costUsd;

    const candidate = raw.candidates?.[0];
    const parts = candidate?.content?.parts ?? [];
    const requests = parts.flatMap((p) => (p.functionCall ? [p.functionCall] : []));
    const finishReason = candidate?.finishReason ?? "none";
    calls.push({
      call: calls.length + 1,
      ...usage,
      ms: Date.now() - started,
      finishReason,
      toolsRequested: requests.map((r) => ({ name: r.name, args: r.args })),
    });

    // No tool wanted: this is the end. Accept it only if it is a complete answer with text.
    if (requests.length === 0) {
      const text = parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("").trim();
      return text && finishReason === "STOP" ? stop("answered", text) : stop("no_usable_answer");
    }

    // A tool is wanted: run it ourselves, then add the request and the result to the conversation.
    messages.push({ role: "model", parts });
    messages.push({
      role: "user",
      parts: requests.map((r) => ({
        functionResponse: { ...(r.id ? { id: r.id } : {}), name: r.name, response: runTool(r.name, r.args) },
      })),
    });
  }
}
