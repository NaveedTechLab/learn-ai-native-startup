// Is this draft fit to send to the person who approves? The rules and the reasons are in SPEC.md.
export type Rules = { avoid: string[]; facts: string[] };
export type Problem = {
  code: "empty" | "too_long" | "placeholder" | "avoided_word" | "unsupported_number";
  found: string;
};
export type DraftCheck = { fit: boolean; problems: Problem[] };

const MAX_LENGTH = 3000;

// Every number written in digits, with its percent sign or word if it has one: 40, 40%, 40 percent, 1,000, 3.5
const numbersIn = (text: string): string[] => text.match(/\d+(?:,\d{3})*(?:\.\d+)?(?:\s*(?:%|per ?cent\b))?/gi) ?? [];
// 1,000 and 1000 are the same number, and so are 40% and 40 percent; 40 and 40% are not.
const sameForm = (number: string): string => number.replaceAll(",", "").replace(/\s*(?:%|per ?cent)$/i, "%");

function hasWholeWord(text: string, word: string): boolean {
  const literal = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])`, "iu").test(text);
}

export function checkDraft(draft: string, rules: Rules): DraftCheck {
  if (draft.trim() === "") return { fit: false, problems: [{ code: "empty", found: "" }] };

  const problems: Problem[] = [];
  const add = (code: Problem["code"], found: string) => {
    if (!problems.some((p) => p.code === code && p.found === found)) problems.push({ code, found });
  };

  if (draft.length > MAX_LENGTH) add("too_long", String(draft.length));
  for (const found of draft.match(/\[[^[\]]*\]|\{\{(?:(?!\{\{|\}\})[\s\S])*\}\}/g) ?? []) add("placeholder", found);
  for (const word of rules.avoid) if (word.trim() !== "" && hasWholeWord(draft, word)) add("avoided_word", word);

  const seenOrSupported = new Set(rules.facts.flatMap(numbersIn).map(sameForm));
  for (const number of numbersIn(draft)) {
    if (seenOrSupported.has(sameForm(number))) continue;
    seenOrSupported.add(sameForm(number)); // already reported: don't list 10,000 and 10000 twice
    add("unsupported_number", number);
  }

  return { fit: problems.length === 0, problems };
}
