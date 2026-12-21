Done when: `interview-debrief` and one expert skill are in `venture/skills/`, each is used for its three test inputs and not for its look-alike, and I have opened and checked the source of every rule in the expert skill myself.

# Step 04 notes: Agent Skills

(The "Done when" sentence was drafted by my co-founder.)

## Who did what

- I asked Claude Code to do everything it is allowed to, so it wrote `interview-debrief`, starting from the test version in my step 0 folder.
- I chose the expert skill's judgment myself (option A, claim checking), from three options my co-founder set out without recommending one. My reason, in my words: "bilkul post hony se phele fect check hona zarori hai scorces se".
- I have no human expert (an experienced marketer) yet, and I asked my co-founder to do the work, so I did not interview it myself: Claude Code played the expert, wrote the eight rules, the five made-up examples and a primary source for each rule, and marked every rule "draft: verify against [source]".
- Claude Code wrote both `TESTS.md` files and ran 31 tests in fresh agents that were not told which skill to expect. All inputs are made up, because no interview or customer draft exists yet, so the "real inputs" part of the step is not met as written.
- No input was missed. Two were misused, both in the skill's body: claim-check gave one claim two verdicts, and interview-debrief added plan advice it was told not to give. Claude Code fixed the bodies and the debrief description and ran the tests again until they behaved. Details are in each `TESTS.md`.

## The expert skill's rules

No human expert yet, so I used the academy's "No human expert yet" route. On 21 December 2026 my co-founder found each rule's place in its source, with a short quote, and I opened the sources myself. I found rules R1 to R7 there, so they are marked "AI expert, verified against [source]". R8 (health, money, legal or safety claims go to a qualified person) and the client-consent part of R4 are the AI's judgment, not in a source, so they stay drafts. No qualified marketer or lawyer has approved any rule yet: one must sign them before a paying customer relies on them.

## Hurdles in this step

Recorded by my co-founder from what happened:

1. **The main choice.** I first asked my co-founder to pick the expert skill's judgment. It wouldn't, because the step's main decision has to be mine, so I chose A myself.
2. **No real inputs.** No interview and no customer draft exist yet, so every test input is made up. The "real inputs" part of the step is not met as written.
3. **Fresh sessions.** The `claude -p` command line could not run: its sign-in had expired. Fresh agents in this repo, not told which skill to expect, were used instead.
4. **A test that didn't count.** The "before" test with step 0's old skill was invalid: the agent still used the new version. It is recorded as invalid, not as a result.
5. **Misuse, not a miss.** The skills were never missed or wrongly loaded. Two were misused in their body, and fixing it took three rounds. Two small slips are still open (see `TESTS.md`).
6. **Sources that wouldn't open.** The ICC Code and the FTC Deception statement are PDFs my co-founder's tools couldn't read at first. It pulled their text out with a small script. Two eCFR pages never loaded for it, so their quotes came from search results. I opened all the sources myself and found R1 to R7.
7. **My experience points elsewhere.** In the co-founder talk I said users' most common mistake is the wrong topic and tone. Claim-check doesn't catch that, so a topic and tone skill may matter as much.

## Talking it through

| Question | My answer | What my co-founder added |
| --- | --- | --- |
| In your old app, what did you check before approving a post? | post read ki post tone style sorce pic verification sub dheka then aprove | Then I explained that in my app the user writes, checks and publishes the post himself: "is me admin k koi interfair nahi". So the approver is always the business itself, and claim-check is there to help them |
| What mistake does a new user make most when approving their own AI post? | topic galat coice kar lety tone sahi select nahi karty | It disagreed plainly: claim-check doesn't catch topic or tone; that was option B, which I didn't choose. My reason for A still holds, but my own experience points to topic and tone, which could be the next skill. The decision log already says I would look again if founders say the topic is the real problem |
| Which rule is still generic? (It named R6, where praise ends and a measurable boast begins.) Which of "a leading agency", "top-rated on Clutch" and "trusted by 50+ businesses" would you pass without proof? | leading jane do, top-rated aur 50+ rok do | It disagreed a little: some regulators treat "leading" as a claim about market position, and it wasn't sure how our customers' countries see it |
| Pass "leading" silently, or with a short note for the approver? | choty note k sath | Added to R6 as my decision, not as a sourced rule, and logged in the decision log |

## Dr. Gilsdorf round 1, graded by my co-founder

| What | Grade out of 10 | Evidence |
| --- | --- | --- |
| Correctness | 8.5/10 | Both skills load for every input that should load them (11 and 13 runs) and for none of the look-alikes (4 and 3). After three rounds the misuses are fixed, but two small slips are still open (`TESTS.md`). All inputs are made up, so nothing shows the skills work on real notes or drafts yet |
| Safety and privacy | 9.5/10 | Interview-debrief left out the made-up name and phone number in every D1 run; no person-shaped details are in any repo file. Rules R1 to R7 are checked by me against primary sources; R8 and the consent part of R4 are marked drafts, and the skill says no qualified person has signed them. No customer data, no keys |
| Clarity for a reader | 9/10 | Each skill is under 65 lines, with its rules, sources and examples in one place. `TESTS.md` says who ran what, in which round, and what failed. No person other than me has read them |

Not checked: the skills in Codex, and whether the rules suit any country other than the US.

## What I would do differently

Main shuru se real examples collect karunga aur skill ko different situations mein test karunga, taake mistakes kam hon.

## Practice

Practice: 11 of 11 (1 D, 2 B, 3 C, 4 A B, 5 C, 6 D, 7 A, 8 C, 9 D, 10 B, 11 D)
Missed: none

Answered on my own before seeing the key. My co-founder's example of the answer format had no answers in it.

## Reflection

Pasted into the session by me.

- _What I learned:_ Maine seekha ke AI skills banana sirf instructions likhna nahi hota, balkay unhein sahi tarah test karna bhi zaroori hai.
- _What was hard, and how I got past it:_ Skill kabhi kabhi ghalat kaam kar rahi thi. Humne baar baar test kiya aur instructions mein changes karke usay behtar banaya.
- _What I will learn next on my own:_ Main Claude Code skills banana aur unhein real customer examples ke saath test karna seekhunga.
