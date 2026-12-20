# Step 3 notes: Code you can direct

**Done when:** `checkDraft` says whether a PostAI draft is fit to send for approval, every case in `SPEC.md` has a passing test that was committed before the code and not changed afterwards, and `REVIEW.md` names one real mistake. (Sentence drafted by my co-founder.)

## Who did what

- The step asks me to write the spec and the tests by hand. I asked Claude Code to do everything it is allowed to, so it chose the function and drafted `SPEC.md` and `check-draft.test.ts`.
- `check-draft.ts` was only a shape that throws "Not written yet" when the tests were first run, so every test failed.
- I decided the main edge case: a draft with a number the business never gave us is stopped, not sent on with a warning. My co-founder set out the two options and their costs first.
- I committed the spec and the failing tests (`accdf77`) before any code existed.
- Claude Code then wrote the code until the ten tests passed, without changing them.
- In the review I picked the draft that the code wrongly passed, from three that Claude Code showed me. It found four more mistakes itself, added five tests that failed first, and fixed the code. All 15 tests pass.

## What was built

`venture/toolkit/check-draft/`: `SPEC.md`, `check-draft.test.ts`, `check-draft.ts` and `REVIEW.md`. It needs no model and no key.

**What passing the tests did not prove:** all ten passed while five mistakes were in the code.

## Hurdles in this step

Recorded by my co-founder from what happened:

1. **My two answers pulled against each other.** I chose to stop drafts with unsupported numbers, then said the customer should see unverified claims highlighted. I looked again and kept the first.
2. **Green tests hid five mistakes.** All ten tests passed while "40 percent" slipped through. Trying awkward drafts found them, not the tests.
3. **The check froze for about 12 seconds** on a strange, huge draft. A new pattern and a time test fixed it.
4. **The check can't judge meaning.** It passes "40 awards" on the fact "40 clinics", and every claim made without digits. Not solved: a person must still read each draft.
5. **The academy's two skills fail part of their own self-tests on this Windows computer** (run on 20 December 2026). Work-checker: 47 of 51 pass. Three failures come from the tests expecting `/` where Windows prints `\`; the fourth is its automatic typecheck. So the tests and typecheck here were run directly, and a separate search found no keys. Practice-questions stops with an error in its mock exam test; not solved, and not needed before step 54.

## Talking it through

| Question | My answer | What my co-founder added |
| --- | --- | --- |
| Step 2's draft, with an unsupported claim, passes this check. What does the customer see instead of "Checked ✓"? | Main clearly show karunga ke kaun se claims verify hue hain aur kaun se claims ke liye business se evidence nahi mila; unverified claims highlight honge, taake customer khud review aur approve kare | This function can't do that yet: it sees only numbers. Finding claims made in words is a later job. The answer also pulls against my decision to stop a draft with an unsupported number |
| Then should an unsupported number be stopped, or shown to the customer highlighted? | Rokna hi theek hai | I kept my decision and gave no new reason. The customer won't know a draft was stopped, and the number may be true: a later step must decide who asks the business for the missing fact |
| The fact is "Serves 40 clinics". Does the code stop "We won 40 awards", and why? | Pass karega: 40 facts mein maujood hai. Code sirf number check karta hai, yeh nahi samajhta ke 40 clinics hain ya 40 awards, is liye jhoota claim bhi pass ho sakta hai | Right. It is written in `SPEC.md` as a limit. So the person who approves must still read every number |

## Practice questions

Practice: 10 of 10 (no misses)

My co-founder's example of the answer format happened to show the right answers to questions 1 and 2, so only the other eight are a clean result.

Answers: 1 A, 2 B, 3 C D, 4 D, 5 A, 6 B, 7 C, 8 A, 9 D, 10 C

## Dr. Gilsdorf round 1, graded by my co-founder

| What | Grade out of 10 | Evidence |
| --- | --- | --- |
| Correctness | 9/10 | All 15 tests and the typecheck pass; five new tests were seen to fail before the fixes. The open limits are listed in `REVIEW.md` |
| Safety and privacy | 9.5/10 | Made-up businesses only, no key, no network; `npm install` reported no known vulnerabilities. One company's data at a time, so there is no way across companies |
| Clarity for a reader | 9/10 | One-page spec, short code, and a review that says who found what. No person other than me has read it |

Not checked: how LinkedIn counts emojis towards its 3,000 characters, and whether these rules suit a real business.

## What I would do differently

Agli baar coding start karne se pehle clear specifications aur edge-case tests banaunga, aur final approval se pehle code khud review karunga.

## Reflection

_What I learned:_ Maine seekha ke tests pass hone ka matlab ye nahi ke code bilkul correct hai. AI code ka meaning nahi samajhta, is liye human review zaroori hai.

_What was hard, and how I got past it:_ Sab se mushkil code ki hidden mistakes identify karna tha. Maine test results aur code ko check kiya aur samjha ke har claim ko manually review karna zaroori hai.

_What I will learn next on my own:_ Main TypeScript testing, code review aur AI-generated code ki limitations detail mein seekhunga.
