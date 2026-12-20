# Step 00 — Readiness Check: my notes

**Done when:** my fork is open in Claude Code (which can't commit or push), this file answers the four founder checks and records a result for each of the seven toolkit tests, says where I start, ends with my reflection, and the `step-00: readiness check` commit and `step-00-done` tag are on my fork on GitHub, made by me in GitHub Desktop.

## The four founder checks

### A. Time for real people

**Weekly hours I will keep:** 8 hours a week — Saturday 4 hours and Sunday 4 hours, both after 5pm. This is the pattern I can hold every week; a few weekends a month may be lost.

**Hours that fall in my customers' working day:** Saturday evening overlaps with retailers' trading hours (many stay open late), so Saturday is my best window for talking to owners. Sunday evening is mostly outside trading hours, but small business owners often do their books and admin then, so it may still work for interviews. I still need one short weekday window (a lunch break or one evening) for discovery in steps 11 and 12 — to be settled there.

_Note to self:_ 8 hours a week is a little under the academy's ~10 hours a week baseline, so this likely means a longer timeline or a smaller first scope. I decide this at step 7, not now.

### B. Accounts and money

**Computer and accounts:** a Windows computer I can install software on, a GitHub account (`NaveedTechLab`) with my fork of the academy repo, and **Claude Code on a paid Claude plan ($20/month)** as my main agent. OpenCode with a free model is also available to me and can serve as a second reviewer.

**Monthly budget for this company:** **$0 while I build**, on the free tiers of Cloudflare, Neon and GitHub, and a free model API for my product's calls. **If a paying client exists, up to $50–100 a month.** My rule: no company spend before the first client; the budget then grows only with revenue.

_Spending limits themselves are set in step 2 (model provider) and step 5 (Cloudflare), before anything can spend._

### C. Your venture

**Path:** the default venture, **Ledger Desk** — I learn the whole company on it first, and switch to my own domain later with the Domain Switch Fork.

**The work my company would do, and for whom:** My company keeps the accounting books for small businesses and retailers, and closes them every month. The owners and managers tell it what happened in a chat they already use — an expense with a photo of the receipt — and ask it questions about their own books, and the company charges a monthly fee per business.

_Rough is fine today: step 7 screens this choice with eight tests._

### D. Your partner or committed expert

**My role:** **builder** — I am the AI builder (full-stack / forward-deployed engineering background). I direct the agent, review the diff and decide.

**Expert role:** **AI expert for now, still looking.** On Ledger Desk the expert is a qualified accountant. Until I find one, I interview my AI as the domain expert, verify every key claim against a primary source (the law, the regulator's guidance, the professional standard, the official docs), record each rule as "AI expert, verified against [source]", and have a qualified accountant sign anything high-stakes before a customer relies on it.

**Solo or founding pair:** **solo** for now. I keep the door open to a founding pair later, and I am building a small human advisory circle from the Idea stage.

## The seven toolkit tests

### 1. Direct Claude Code (or Codex) from a spec and failure tests

**Result: PASS.** I wrote the spec and three failing Vitest tests myself (in `toolkit-tests/test-1/`); the function was then written to them without touching the tests, and all three pass (`npx vitest run` → 3 passed). I explained each part of the function; my first attempt got the timezone direction wrong (I said positive timezones shift the day, but it is the zones west of UTC), and I corrected it after the explanation.

### 2. Read a short TypeScript file

**Result: PASS.** I read `toolkit-tests/test-2/bankTotals.ts` without help and said what each of the five functions takes and returns, that only `totalByMonthFromFile` waits (`await read(path)`) while `totalByMonth` is synchronous, and one way the code goes wrong: a comma inside the description (`2026-12-01,Uber, ride to airport,25.50`) makes `split(",")` return four parts, so `amount` receives `" ride to airport"`, `Number(...)` gives `NaN`, and the whole month's total becomes `NaN` (`2026-12: NaN` in `formatTotals`).

### 3. Branch, commit and push in GitHub Desktop

**Result: PASS** (filled in on 20 December 2026, during step 3, after checking the fork). The `step-00: readiness check` commit (`9e79dca`) and the `step-00-done` tag are on my fork on GitHub. Claude can't commit or push, so I made both.

### 4. Deploy a Worker that reads a Neon table

**Result: PASS (commands run by my AI co-founder at my request).** The Worker is in `toolkit-tests/test-4/` (`src/index.ts` counts the rows of `bank_lines`; `schema.sql` creates it with three rows). On 16 December 2026:

- Created a throwaway Neon project, `step00-test4-rowcount`, and loaded `schema.sql` into it (row count 3). I kept my existing `learn-ai-native-startup` project out of it, so deleting the test database couldn't touch anything else.
- Deployed the Worker with Wrangler and set `DATABASE_URL` as a Worker secret, piped straight from the Neon CLI into `wrangler secret put`. The connection string was never printed, pasted into a chat or written to a file.
- The deployed URL answered `{"table":"bank_lines","rows":3}`.
- `.dev.vars` and `.wrangler/` are git-ignored (`git check-ignore` confirms), and no file in the repo contains a connection string.
- Deleted the Worker (`wrangler delete`; the URL now returns 404) and the Neon project (`neon projects delete`; it is gone from the project list).

_Note to self:_ the AI ran these commands. I still need to be able to explain each one: what `wrangler deploy`, `wrangler secret put` and `wrangler delete` do, and why the secret never goes into Git. Step 5 teaches them if I can't.

### 5. Explain an agent loop, a tool and an MCP server

**Result: PASS.** I explained model call, token, tool, agent loop, MCP server and AI Worker in my own words without help. My first attempt said the AI runs tools and runs the loop itself; after the correction ("the model has no hands, it can only ask") I restated it correctly: the model only writes a request (a tool call with a call id), and my code decides whether to run it, runs it, and drives the five steps — call, keep, check, run, return.

### 6. Write an Agent Skill that Claude picks at the right time

**Result: PASS.** I wrote `toolkit-tests/test-6/interview-debrief/SKILL.md`: a skill that turns rough interview notes into a debrief (confirmed, challenged, surprising), with a description that says what it does, when to use it and when not to. Blind check: I gave three requests without labels — (1) summarise a blog post, (2) real discovery-call notes asking for confirmed/challenged/surprising, (3) rough customer-call notes asking for a **translation** into English. The skill was chosen exactly once, for request 2. Request 3 was my boundary test: it looks like interview notes but asks for a translation, and the description's "Do not use for … translating notes" stopped it.

### 7. Build a golden set and price a model call

**Result: PASS (set and run built by my AI co-founder at my request).** `toolkit-tests/test-7/golden.json` holds five "categorize this bank line" cases with a fixed list of seven categories and the right answer for each. `run.mjs` sends each case once to **Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`, temperature 0; the key comes from the environment and is in no file), scores the answers in code by exact match, and writes `results.json`.

| Case | Expected | Model said | Input tokens | Output tokens |
| --- | --- | --- | --- | --- |
| 1 Uber trip | Travel | Travel ✅ | 76 | 1 |
| 2 Starbucks | Meals | Meals ✅ | 74 | 1 |
| 3 Printer paper | Office supplies | Office supplies ✅ | 77 | 2 |
| 4 GitHub plan | Software | Software ✅ | 70 | 1 |
| 5 Account fee | Bank fees | Bank fees ✅ | 70 | 2 |

**Score: 5/5.** Totals: 367 input tokens, 7 output tokens. No thinking tokens were used (`totalTokenCount` = prompt + output).

**Cost**, at the published paid-tier price on Google's Gemini API pricing page (checked 16 December 2026): input $0.30 and output $2.50 per 1M tokens, with thinking tokens billed as output.

- Input: 367 × $0.30 / 1,000,000 = $0.0001101
- Output: 7 × $2.50 / 1,000,000 = $0.0000175
- **Run total: $0.0001276** (about $0.0255 per 1,000 bank lines at this prompt size). On the free tier it actually cost $0.

_Lessons:_ the first model I tried (`gemini-2.5-flash-lite`) is closed to new users, so a model id is something to check, not assume. Five easy cases prove the method, not the model: a real golden set needs hard and ambiguous lines (step 6).

## Result: I start at step 1

All seven toolkit tests passed (test 3 once this commit and tag are pushed), so I could skip to step 7. I start at step 1 anyway and do every step in order: my AI co-founder ran the commands for tests 4 and 7, and I want to be able to explain and defend that work myself (Defence 1 at step 6). The toolkit also sets up my `venture/` workspace and decision log, which every later step builds on.

## Reflection

_What I learned:_ the model never acts by itself. It only asks for a tool, and my code decides and runs it. Deploying to the cloud safely means keeping secrets out of Git and chats, and deleting what I no longer need. A golden set and token counts turn "does it work, and what does it cost?" into numbers.

_What was hard, and how I got past it:_ I got the timezone direction in `daysOverdue` wrong, and I first thought the AI runs its own loop. I fixed both by asking for an explanation and restating it in my own words. In test 7 the first model id was closed to new users; I read the error and switched to the model it named.

_What I will learn next on my own:_ the Wrangler and Neon commands my co-founder ran in test 4 (deploy, secrets, delete), until I can explain each one without help, and how to write harder golden-set cases with ambiguous bank lines before step 6.
