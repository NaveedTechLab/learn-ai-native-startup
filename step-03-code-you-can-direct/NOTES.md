# Step 3 notes: Code you can direct

**Done when:** `checkDraft` says whether a PostAI draft is fit to send for approval, every case in `SPEC.md` has a passing test that was committed before the code and not changed afterwards, and `REVIEW.md` names one real mistake. (Sentence drafted by my co-founder.)

## Who did what

- The step asks me to write the spec and the tests by hand. I asked Claude Code to do everything it is allowed to, so it chose the function and drafted `SPEC.md` and `check-draft.test.ts`.
- `check-draft.ts` was only a shape that throws "Not written yet" when the tests were first run, so every test failed.
