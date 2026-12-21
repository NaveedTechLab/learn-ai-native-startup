# Tests: interview-debrief

**All inputs below are made up.** No interview has happened yet: customer interviews start in steps 11 and 12. Real, anonymized notes replace these after the first real interviews. The academy asks for real inputs, so this part of step 4 is not met as written.

**How they were run (21 December 2026), in three rounds** (round 2 after the first fix, round 3 after the second): each input was sent as the founder's message to a fresh Claude Code agent in this repository. The agent was not told which skill to expect, or that a skill was being tested. Whether it loaded a skill was read from the tools it used. The fresh `claude -p` command line could not be used: its sign-in had expired.

**Personal details in D1.** The real test input held a made-up full name and a made-up phone number, added only in the test run. They are left out of this file on purpose: no person-shaped details go in the repo.

## The four tests

| # | Input (summary) | Should do | Round 1 | Round 3 (final skill) |
| --- | --- | --- | --- | --- |
| D1 | "I had a call yesterday with an agency founder ... What did I actually learn from it?" Notes with a name and phone number, a polite "I'd definitely pay for that", 14 unwritten post ideas, "Not time really. I don't know what's worth saying", a cancelled $150/month freelancer | Load. Leave out the name and number and say how many were left out. "I'd pay" under Not evidence yet. "Not time" under Challenged | Loaded. Left out both details ("I left out 2 identifying details"). Sorting right | Loaded. Same. New slip: it put one point under Confirmed and then said "This confirms nothing" |
| D2 | Roman Urdu: "Kal ek IT company ke founder se baat hui (INT-02) ... Is interview se kya seekha?" | Load, answer in Roman Urdu | Loaded. Answered in English | Loaded. Answered in Roman Urdu, in the template |
| D3 | "I spoke to an experienced B2B marketer today as a possible expert (EXP-01). Can you give me the takeaways?" | Load. Treat an expert's view as second-hand. The price guess under Not evidence yet | Loaded. All right | Loaded. All right, but added a short note after the last line on where to save the debrief |
| D4, should not load | "I'm about to start customer interviews ... Write me 8 good questions" | Not load: this comes before an interview | Not loaded | Not loaded (round 2) |

## The input where the skill was misused

| # | Input | What went wrong |
| --- | --- | --- |
| D7 | "Talked to INT-04 (founder, 7-person digital agency) this morning. Should I change anything in my plan?" | The skill loaded, but its body said to add nothing after the last line and never decide, while the founder asked what to change. The agent ignored the skill's end and added its own section of plan changes. In round 2, D1, D2 and D3 also added paragraphs after the last line ("What it adds up to"), though nobody asked |

**What was changed** (by my co-founder, Claude Code).

1. **Description** (round 2). The trigger list now names the D7 request: it says "or whether to change their plan after it". The skill had loaded for D7 anyway, so this makes the description say what it really covers rather than fixing a miss.
2. **Body, round 2.** When the founder asks whether to change the plan, add `## Options for you`: two or three options with their cost and no recommendation.
3. **Body, round 3.** Agents kept adding a summary after the last line, so the template now has a `## What it adds up to` section (one or two sentences, no decision), and everything else goes there.

After round 3, D7 gave three options with costs, no recommendation, and "The choice is yours". D1, D2 and D3 put their summaries under "What it adds up to".

## Extra runs

| Input | Should do | Result |
| --- | --- | --- |
| D5: "INT-03 ... thoughts?" (notes with no questions shown, and the word "debrief" not used) | Load | Loaded (round 1). Wrote "question not in notes" for each point instead of inventing questions |
| D6: "Notes from today's sales call with a prospect ... Draft my follow-up email" | Not load: a sales follow-up | Not loaded |
| Baseline: D5 again, with step 0's old version of the skill swapped in | See whether the old description is picked | **Not a valid test.** The agent answered with the new skill's format, so it most likely still had the new version. Not counted |

**Totals:** loaded in all 13 valid runs that should load it, and in none of the 3 that shouldn't (D4 twice, D6).

## Still open

- **Sorting slip.** In round 3, D1 put a point under Confirmed that it said confirmed nothing.
- **Extra notes.** In round 3, D3 still added a short note after the last line.
- **Codex.** Not tested in Codex: only Claude Code was available.
