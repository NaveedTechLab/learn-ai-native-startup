// Step 00, toolkit test 7: run the golden set through a model once, score it, and record token counts.
// Usage: GOOGLE_API_KEY must be set in the environment (never in a file). Run: node run.mjs
// Writes results.json (answers, score, token counts). No key is written anywhere.
import { readFileSync, writeFileSync } from "node:fs";

const MODEL = "gemini-3.5-flash-lite";
const key = process.env.GOOGLE_API_KEY;
if (!key) throw new Error("GOOGLE_API_KEY is not set");

const golden = JSON.parse(readFileSync(new URL("./golden.json", import.meta.url), "utf8"));

async function categorize(line) {
  const prompt =
    `${golden.task}\nAllowed categories: ${golden.categories.join(", ")}.\n` +
    `Answer with the category name only, nothing else.\n\nBank line: ${line}`;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0 },
      }),
    },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const body = await res.json();
  const answer = body.candidates[0].content.parts.map((p) => p.text).join("").trim();
  const usage = body.usageMetadata;
  return {
    answer,
    inputTokens: usage.promptTokenCount,
    outputTokens: usage.candidatesTokenCount ?? 0,
  };
}

const rows = [];
for (const c of golden.cases) {
  const r = await categorize(c.line);
  rows.push({ ...c, ...r, correct: r.answer.toLowerCase() === c.expected.toLowerCase() });
}

const score = rows.filter((r) => r.correct).length;
const inputTokens = rows.reduce((s, r) => s + r.inputTokens, 0);
const outputTokens = rows.reduce((s, r) => s + r.outputTokens, 0);
const result = { model: MODEL, ranAt: new Date().toISOString(), score: `${score}/${rows.length}`, inputTokens, outputTokens, rows };

writeFileSync(new URL("./results.json", import.meta.url), JSON.stringify(result, null, 2) + "\n");
console.table(rows.map(({ id, expected, answer, correct, inputTokens, outputTokens }) => ({ id, expected, answer, correct, inputTokens, outputTokens })));
console.log(`Score ${result.score}; input tokens ${inputTokens}; output tokens ${outputTokens}`);
