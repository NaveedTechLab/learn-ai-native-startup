# Review of `check-draft.ts`

Written by Claude Code at the founder's request. The founder's own catch is marked below; the other findings are Claude Code's, from running the code on awkward drafts.

## The mistake the founder's review caught

The business's only fact was "Serves 40 clinics". The first version stopped "40% of patients hang up" but **passed "40 percent of patients hang up"**. The code kept a `%` sign only when it touched the digits, so "40 percent" was read as plain 40, which the fact supports. Every test passed while this was wrong.

How it was caught: Claude Code knew something was wrong, explained how the code reads numbers, and showed the founder three drafts. The founder picked the one the code wrongly passes ("Draft C") without being told which. The founder did not find it unprompted.

## The checklist, on the first version

| Question | Answer |
| --- | --- |
| Does the code do only what the spec says? | No: findings 1 to 5 |
| Did Claude change a test to make it pass? | No. The ten tests are as committed in `accdf77`; five more were added below them |
| Is any case in the spec untested? | No case, but parts of the rules were: percent in words, two-line placeholders, the same number written two ways |
| What about empty input, a wrong type or a huge list? | Empty input is case 2. A wrong type is refused by TypeScript, not checked while the code runs. Huge input froze it: finding 5 |
| Is there anything I can't explain? | The founder answers this in the co-founder talk (step 3 `NOTES.md`) |

## Findings

Each was fixed only after a new test had been seen to fail on the first version.

| # | What the first version did | Why it matters | Test |
| --- | --- | --- | --- |
| 1 | Passed "40 percent" on the fact "40 clinics" | A false claim reaches the approver as checked | Case 11 |
| 2 | Missed `{{first name}}` split over two lines | A half-filled post could go out | Case 12 |
| 3 | Listed 10,000 and 10000 as two problems | Noise, and against the spec | Case 13 |
| 4 | Stopped a normal sentence when the avoid list had a blank entry | One empty box in the settings could stop good posts | Case 14 |
| 5 | Took about 12 seconds on 100,000 brackets | One strange draft could hold up the worker | Case 15 |

## Still open, not fixed

- Claims without digits pass. The real draft from step 2, with its unsupported claims, gets `fit: true`.
- "5k" and "$5" pass if a fact says "5 clinics".
- "don’t" with a curly apostrophe is missed when the list says "don't"; so is "game-changer" for "game changer".
- Numbers grouped as 1,00,000 are stopped even when a fact supports them.
