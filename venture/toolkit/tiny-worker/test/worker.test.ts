// No key and no network: the model is replaced by saved or made-up answers.
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { CallModel, Message, Part, RawAnswer } from "../src/model.ts";
import { runTool } from "../src/tool.ts";
import { runWorker } from "../src/worker.ts";

function replay(answers: RawAnswer[], repeatLast = false) {
  const sent: Message[][] = [];
  const callModel: CallModel = async (messages) => {
    const answer = answers[repeatLast ? Math.min(sent.length, answers.length - 1) : sent.length];
    sent.push(structuredClone(messages));
    if (!answer) throw new Error("The worker made more calls than were recorded");
    return answer;
  };
  return { callModel, sent };
}
const made = (parts: Part[], finishReason = "STOP", promptTokenCount = 100): RawAnswer => ({
  candidates: [{ content: { role: "model", parts }, finishReason }],
  usageMetadata: { promptTokenCount, candidatesTokenCount: 10 },
});
const asksForTool = made([{ functionCall: { id: "c1", name: "lookupBrandVoice", args: { business: "Cedar Lane Software" } } }]);

describe("the caps", () => {
  it("stops at the turn cap when the model keeps asking for the tool", async () => {
    const { callModel, sent } = replay([asksForTool], true);
    // 20 calls is a safety net, so a broken cap fails the test instead of hanging it.
    const guarded: CallModel = async (m) => {
      if (sent.length >= 20) throw new Error("The turn cap did not stop the loop");
      return callModel(m);
    };
    const run = await runWorker("task", guarded, { maxTurns: 5, maxCostUsd: 1 });
    expect(run).toMatchObject({ stopped: "turn_cap", answer: null });
    expect(sent).toHaveLength(5);
  });

  it("stops at the cost cap before making another call", async () => {
    const dear = made([{ functionCall: { name: "lookupBrandVoice", args: { business: "Cedar Lane Software" } } }], "STOP", 200_000); // about 6 cents
    const { callModel, sent } = replay([dear]);
    const run = await runWorker("task", callModel, { maxTurns: 5, maxCostUsd: 0.05 });
    expect(run.stopped).toBe("cost_cap");
    expect(sent).toHaveLength(1);
  });
});

describe("the loop", () => {
  it("sends the tool's result back with the same call id", async () => {
    const { callModel, sent } = replay([asksForTool, made([{ text: "A post." }])]);
    const run = await runWorker("task", callModel);
    expect(run).toMatchObject({ stopped: "answered", answer: "A post." });
    expect(sent[1]?.at(-1)?.parts[0]?.functionResponse).toMatchObject({
      id: "c1",
      name: "lookupBrandVoice",
      response: { audience: "Owners of small dental clinics" },
    });
  });

  it("does not pass off a cut-off answer as finished", async () => {
    const run = await runWorker("task", replay([made([{ text: "Half a po" }], "MAX_TOKENS")]).callModel);
    expect(run).toMatchObject({ stopped: "no_usable_answer", answer: null });
  });
});

describe("the tool", () => {
  it("answers bad requests with an error instead of crashing", () => {
    expect(runTool("publishPost", {})).toHaveProperty("error");
    expect(runTool("lookupBrandVoice", {})).toHaveProperty("error");
    expect(runTool("lookupBrandVoice", { business: "Nobody Ltd" })).toHaveProperty("error");
  });
});

const fixture = new URL("../fixtures/recorded-run.json", import.meta.url);
describe.runIf(existsSync(fixture))("the recorded real run", () => {
  it("calls the tool once with the right business, then stops on the answer", async () => {
    const saved = JSON.parse(readFileSync(fixture, "utf8")) as { task: string; answers: RawAnswer[] };
    const run = await runWorker(saved.task, replay(saved.answers).callModel);
    expect(run.stopped).toBe("answered");
    expect(run.calls.flatMap((c) => c.toolsRequested)).toEqual([{ name: "lookupBrandVoice", args: { business: "Cedar Lane Software" } }]);
    expect(run.calls).toHaveLength(saved.answers.length);
    expect(run.answer).toBeTruthy();
  });
});
