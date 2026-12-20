// One model call: send the conversation, get back text or a request for a tool.
import { brandVoiceTool } from "./tool.ts";

export const MODEL = "gemini-3.5-flash-lite";
// Published paid price in US dollars per token (checked 16 December 2026). The free tier charges $0.
const PRICE = { input: 0.3 / 1_000_000, output: 2.5 / 1_000_000 };

export type Part = {
  text?: string;
  thought?: boolean;
  functionCall?: { id?: string; name: string; args?: unknown };
  functionResponse?: { id?: string; name: string; response: object };
};
export type Message = { role: "user" | "model"; parts: Part[] };
export type RawAnswer = {
  candidates?: { content?: Message; finishReason?: string }[];
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number };
};
export type CallModel = (messages: Message[]) => Promise<RawAnswer>;

export const callGemini: CallModel = async (messages) => {
  const key = process.env.GOOGLE_API_KEY;
  if (!key) throw new Error("GOOGLE_API_KEY is not set");
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: "You draft LinkedIn posts for a business in its own voice. A person reviews every draft; you never publish. Use only facts you were given." }],
      },
      contents: messages,
      tools: [{ functionDeclarations: [brandVoiceTool] }],
      generationConfig: { maxOutputTokens: 1000 }, // one answer can't run away either
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`Model call failed: HTTP ${res.status}`);
  return (await res.json()) as RawAnswer;
};

// Thinking tokens are billed as output, so they count in the cost.
export function usageOf(raw: RawAnswer) {
  const u = raw.usageMetadata;
  if (u?.promptTokenCount === undefined) throw new Error("The answer has no token counts, so its cost is unknown");
  const inputTokens = u.promptTokenCount;
  const outputTokens = (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0);
  return { inputTokens, outputTokens, costUsd: inputTokens * PRICE.input + outputTokens * PRICE.output };
}
