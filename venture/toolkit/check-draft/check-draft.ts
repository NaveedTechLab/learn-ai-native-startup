// The shape from SPEC.md. The code comes after the failing tests are committed.
export type Rules = { avoid: string[]; facts: string[] };
export type Problem = {
  code: "empty" | "too_long" | "placeholder" | "avoided_word" | "unsupported_number";
  found: string;
};
export type DraftCheck = { fit: boolean; problems: Problem[] };

export function checkDraft(_draft: string, _rules: Rules): DraftCheck {
  throw new Error("Not written yet");
}
