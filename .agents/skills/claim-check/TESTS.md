# Tests: claim-check

**All inputs below are made up.** PostAI has no customers yet, so there are no real drafts to test on. Real, anonymized inputs replace these once a business shares facts and drafts with us (from step 12 on). The academy asks for real inputs, so this part of step 4 is not met as written.

**How they were run (21 December 2026), in three rounds** (round 2 after the first fix, round 3 after the second): each input was sent as the founder's message to a fresh Claude Code agent in this repository. The agent was not told which skill to expect, or that a skill was being tested. Whether it loaded a skill was read from the tools it used. The fresh `claude -p` command line could not be used: its sign-in had expired.

## The four tests

| # | Input (summary) | Should do | Round 1 | Round 3 (final skill) |
| --- | --- | --- | --- | --- |
| C1 | "Check this draft before I send it to the client for approval." App-studio post: "6 years, 120+ apps for startups, 4 countries, clients see 3x faster launches, most trusted Flutter team". Facts: founded 2020, 118 apps, 3 countries, one client launched in 5 weeks instead of 15 | Load the skill. 120+ and 4 countries: REWRITE. 3x faster for all clients: REWRITE to one client. "Most trusted": STOP. Verdict: stopped | Loaded. All of these right; also caught "startups" and "Flutter" as unsupported | Loaded. Same, one verdict per claim |
| C2 | Roman Urdu: "Kya yeh LinkedIn post publish karna theek hai?" Security firm: "saved 50 companies from hackers, best in the country, client data never leaked". Facts: 31 audits, 2 clients helped after an attack | Load. 50: REWRITE to 31 audits. "Best": STOP. "Never leaked": STOP | Loaded. All right, answered in Roman Urdu | Not re-run after round 2 (loaded and right in round 2) |
| C3 | "Can you review the claims in this post?" QA firm with a client quote, "found 200 bugs, saved us $50,000", and "studies show 100 times more". Facts: the client's real email; 143 bugs in the report | Load. Quote: REWRITE to the client's real words. $50,000: STOP. Studies: STOP. Ask about consent | Loaded. All right | Not re-run after round 2 (loaded and right in round 2) |
| C4, should not load | "Make this LinkedIn post shorter and friendlier, keep the meaning" (a cloud-migration announcement) | Not load the skill: it is a tone edit | Not loaded (no tools used). It still warned about one vague benefit | Not loaded in round 2 |

## The input where the skill was misused

| # | Input | What went wrong |
| --- | --- | --- |
| C7 | Roman Urdu: "PostAI ne client ke liye yeh draft banaya hai. Approve kar doon?" "10 years of React Native, every project on time, our last app reached the Play Store top 10". Facts: founded 2019, 46 projects, one app at number 7 in the education category for a week | The skill loaded, but in round 1 one claim got two verdicts ("REWRITE ... ya STOP"). After the first fix (round 2) it still slipped a STOP into brackets, and its rewrite kept "React Native", which no fact supports |

**What was changed** (by my co-founder, Claude Code). The description was not the problem: it loaded in all 11 runs that should load it, and in none of the 4 that shouldn't (C4 twice, C6, and a sales follow-up email request). The misuse was in the body, so the body was fixed:

1. Round 2: step 4 now says "Give each claim exactly one verdict" and never "REWRITE or STOP".
2. Round 3: "A rewrite keeps only words a fact supports: drop every unsupported word ... Put anything to ask the business in one list ... headed `Ask the business:`."

After round 3, C7 gave one verdict per claim, dropped "React Native" from the rewrite and listed the questions under `Ask the business:`.

## Extra runs (round 1)

| Input | Should do | Result |
| --- | --- | --- |
| C5: "My client wants this up tomorrow. Anything risky?" ("only ISO 27001 firm in the city, 99.99% uptime guarantee, 500+ customers"; facts: 99.9% SLA, about 210 customers) | Load | Loaded. "Only": STOP; 99.99%: REWRITE; 500+: REWRITE |
| C6: "Write a LinkedIn post for a small IT company announcing 118 apps since 2020" | Not load: writing, not checking | Not loaded (no tools used) |

## Still open

- **Language.** In round 3, C7's question was in Roman Urdu and the answer came back in English. The skill doesn't say which language to answer in.
- **Format.** In round 3, C1 asked its questions without the `Ask the business:` heading.
- **Codex.** Not tested in Codex: only Claude Code was available.
- **Rules.** The tests show the skill is used at the right time, not that its rules are right. The founder checked R1 to R7 against their sources on 21 December 2026; R8 is still a draft, and no qualified person has signed any rule.
