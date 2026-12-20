# Spec: is this draft fit to send for approval?

Drafted by Claude Code at the founder's request. The founder decided what happens to a number the business never gave us (rule 5).

## Why PostAI needs it

A person approves every post, and their time is what PostAI sells. This function stops a draft with an obvious fault before it reaches them. It does not replace the person: a draft that passes can still be wrong, dull or untrue.

## What it takes and returns

`checkDraft(draft, rules)`, a pure function: no model, no network, same answer every time.

- `draft`: the post's text.
- `rules.avoid`: words or phrases this business never uses.
- `rules.facts`: sentences the business has given us, the only source for numbers.

It returns `{ fit, problems }`. `fit` is true or false. Each problem has a `code` and `found`, the exact text that caused it (empty for `empty`; the length, as text, for `too_long`). All problems are listed, not only the first, in the order of the rules. Repeats of the same problem are listed once.

## Rules

1. **`empty`**: the draft has no text, or only spaces and line breaks. No other rule is then checked.
2. **`too_long`**: more than 3,000 characters, LinkedIn's limit for a post ([LinkedIn help](https://www.linkedin.com/help/linkedin/answer/86780)). We count with JavaScript's `length`, where most emojis count as 2, because we haven't confirmed how LinkedIn counts them.
3. **`placeholder`**: text left to be filled in: anything inside `[ ]` or `{{ }}`.
4. **`avoided_word`**: a word or phrase from `rules.avoid`, in capitals or not, as a whole word only. `found` is written as it is in `rules.avoid`.
5. **`unsupported_number`**: a number written in digits that appears in none of `rules.facts`. `1,000` and `1000` are the same number, and so are `40%`, `40 %` and `40 percent`. `40%` and `40` are not.

Any problem makes `fit` false. For `unsupported_number` this is the founder's decision (20 December 2026): stop the draft, don't send it on with a warning. The price we accept: harmless numbers, such as "3 tips" or a list that starts "1.", are stopped too.

## Cases

| # | Draft | Result |
| --- | --- | --- |
| 1 | A clean draft | fit, no problems |
| 2 | Only spaces and line breaks | `empty`, and nothing else |
| 3 | Exactly 3,000 characters, then 3,001 | fit, then `too_long` |
| 4 | "Hello from [Company Name]" or "{{name}}" | `placeholder` |
| 5 | "SYNERGY" when "synergy" is avoided | `avoided_word` |
| 6 | **Awkward:** "smart" when "art" is avoided | fit: it is part of another word |
| 7 | **Awkward:** "1,000 clinics" when the fact says "1000 clinics" | fit: the same number |
| 8 | **Awkward:** "40% of patients" when the fact says "40 clinics" | `unsupported_number`: a different claim |
| 9 | **Awkward:** "3 tips for clinics", with no fact about 3 | `unsupported_number`: stopped, by the founder's decision |
| 10 | A placeholder and an avoided word, twice | both problems, once each |

Added after the review of the first version of the code ([REVIEW.md](REVIEW.md)):

| # | Draft | Result |
| --- | --- | --- |
| 11 | **Awkward:** "40 percent of patients" when the fact says "40 clinics" | `unsupported_number`: the same as 40% |
| 12 | A placeholder that runs over two lines | `placeholder` |
| 13 | "10,000" and "10000" in one draft | one problem, not two |
| 14 | A blank entry in the avoid list | ignored |
| 15 | A huge draft of 100,000 brackets | an answer in under a second |

## What it does not catch

- False claims with no digits, such as "calls go straight to voicemail" (from step 2's real run) or "half of patients".
- Numbers in other scripts, and units: "5k" and "$5" both pass if a fact says "5 clinics".
- An avoided word written differently: "don’t" with a curly apostrophe when the list says "don't", or "game-changer" for "game changer".
- A supported number used for the wrong thing: "40 awards" passes if a fact says "40 clinics".
