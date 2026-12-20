// The worker's one tool: facts the model doesn't have. Every business here is made up.
import { z } from "zod";

export const brandVoiceInput = z.object({
  business: z.string().min(1).describe("The business's name, exactly as given in the task"),
});

const voices: Record<string, object> = {
  "Cedar Lane Software": {
    whatTheyDo: "Builds booking systems for dental clinics",
    audience: "Owners of small dental clinics",
    tone: "Plain, warm and practical. Short sentences.",
    avoid: ["buzzwords", "emojis", "made-up numbers or client results"],
  },
};

// What the model is told: a name, when to use it, and the shape of its input.
export const brandVoiceTool = {
  name: "lookupBrandVoice",
  description:
    "Returns what a business does, its audience, its tone of voice and what to avoid. Call it before writing any post for that business.",
  parametersJsonSchema: z.toJSONSchema(brandVoiceInput),
};

// What our code does when the model asks. A bad request gets an error back, not a crash.
export function runTool(name: string, args: unknown): object {
  if (name !== brandVoiceTool.name) return { error: `Unknown tool: ${name}` };
  const input = brandVoiceInput.safeParse(args);
  if (!input.success) return { error: "Invalid input: 'business' must be a non-empty text" };
  return voices[input.data.business] ?? { error: `No brand voice found for ${input.data.business}` };
}
