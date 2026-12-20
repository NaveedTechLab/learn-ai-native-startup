// One test per case in SPEC.md. Every business and fact here is made up.
import { expect, it } from "vitest";
import { checkDraft, type Rules } from "./check-draft.ts";

const rules = (r: Partial<Rules> = {}): Rules => ({ avoid: [], facts: [], ...r });
const clean = { fit: true, problems: [] };

it("case 1: passes a clean draft", () => {
  const draft = "Phone lines get busy. Online booking lets patients choose a time that suits them.";
  expect(checkDraft(draft, rules({ avoid: ["synergy"] }))).toEqual(clean);
});

it("case 2: stops a draft with no text", () => {
  const empty = { fit: false, problems: [{ code: "empty", found: "" }] };
  expect(checkDraft("", rules())).toEqual(empty);
  expect(checkDraft("  \n\t ", rules())).toEqual(empty);
});

it("case 3: allows 3,000 characters and stops 3,001", () => {
  expect(checkDraft("a".repeat(3000), rules())).toEqual(clean);
  expect(checkDraft("a".repeat(3001), rules())).toEqual({ fit: false, problems: [{ code: "too_long", found: "3001" }] });
});

it("case 4: stops text left to be filled in", () => {
  expect(checkDraft("Hello from [Company Name].", rules())).toEqual({
    fit: false,
    problems: [{ code: "placeholder", found: "[Company Name]" }],
  });
  expect(checkDraft("Hi {{name}}, welcome.", rules())).toEqual({
    fit: false,
    problems: [{ code: "placeholder", found: "{{name}}" }],
  });
});

it("case 5: stops an avoided word, in capitals or not", () => {
  expect(checkDraft("We bring SYNERGY.", rules({ avoid: ["synergy"] }))).toEqual({
    fit: false,
    problems: [{ code: "avoided_word", found: "synergy" }],
  });
});

it("case 6: ignores an avoided word inside another word", () => {
  expect(checkDraft("A smart way to book.", rules({ avoid: ["art"] }))).toEqual(clean);
});

it("case 7: reads 1,000 and 1000 as the same number", () => {
  expect(checkDraft("We serve 1,000 clinics.", rules({ facts: ["Serves 1000 clinics"] }))).toEqual(clean);
});

it("case 8: does not let the fact '40 clinics' support '40%'", () => {
  expect(checkDraft("40% of patients hang up.", rules({ facts: ["Serves 40 clinics"] }))).toEqual({
    fit: false,
    problems: [{ code: "unsupported_number", found: "40%" }],
  });
});

it("case 9: stops '3 tips' when no fact mentions 3 (the founder's decision)", () => {
  expect(checkDraft("3 tips for clinics.", rules())).toEqual({
    fit: false,
    problems: [{ code: "unsupported_number", found: "3" }],
  });
});

it("case 10: lists every problem, each one once", () => {
  const draft = "Synergy at [Company Name]. More synergy at [Company Name].";
  expect(checkDraft(draft, rules({ avoid: ["synergy"] }))).toEqual({
    fit: false,
    problems: [
      { code: "placeholder", found: "[Company Name]" },
      { code: "avoided_word", found: "synergy" },
    ],
  });
});
