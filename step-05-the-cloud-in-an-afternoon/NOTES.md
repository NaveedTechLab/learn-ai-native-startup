Done when: a billing notification is set before anything is deployed; the `postai-toolkit` Worker with `/hello`, `/count/<company>` and `/rows` is deployed and checked; three tests prove that one made-up company can't see another's rows (and each failed while row-level security was not forced); and every resource is deleted, as `CLEANUP.md` records.

# Step 05 notes: The Cloud in an Afternoon

(The "Done when" sentence was drafted by my co-founder.)

## Who did what

- **Me:** I signed in to Cloudflare and Neon in my browser, chose the $1 alert (the step's main decision) and gave my reason, approved every install, cloud change and deploy, ran the first deploy with its secret in my own PowerShell, took `cloud.png`, deleted the Worker, the Neon project and `.dev.vars` myself, chose to keep the alert and the sign-ins, explained the policy back in the co-founder talk, and answered the practice questions.
- **My co-founder (Claude Code):** set out the options without recommending one, ran every `cf` and `neonctl` command after I approved it, wrote the Worker, the migrations, the role setup, the tests and `CLEANUP.md`, ran the tests and the `FORCE` demo, checked each deleted resource, and drafted these notes, the "Done when" sentence and the Gilsdorf grades.

## Billing notification and limits

Set on 21 December 2026, **before anything was deployed**.

- **Cloudflare:** my co-founder signed `cf` in (I approved it in the browser) and, after a dry run I approved, created a `billing_budget_alert` named "PostAI budget alert 1 USD": an email when the whole account's usage charges reach **$1** in a billing period. I chose $1 (option A); my reason: "mujhe free me karna hai". Cloudflare's own automatic budget alert ($10, $20, $50, $100) stays on.
- **Why not `billing_usage_alert`:** the step names it, but Cloudflare's docs say usage-based notifications are for add-ons on the Professional plan or higher. The budget alert covers the account's total usage spend, which is what I want to know about.
- **What can cost money:** my Workers plan is **Free**, so Workers and Durable Objects stop at the daily limits instead of charging. R2 is on pay-as-you-go (a payment method is on file), and this step uses no R2.
- **Neon:** signed in with `neonctl` (I approved it in the browser). My plan is **Free**, with no monthly cost. Its limits ([Neon plans](https://neon.com/docs/introduction/plans), read 21 December 2026): 100 projects, 10 branches per project, 100 CU-hours of compute per project per month, 1 GB of storage per project (20 GB in all), autoscaling up to 2 CU, and 5 GB of public network transfer per project per month. On Free, going over a limit suspends the compute instead of billing.

## What we built

All in `venture/toolkit/cloud-afternoon/`, written and run by my co-founder; I approved each install, sign-in and cloud change.

- **Worker `postai-toolkit`** (made with `cf init`, `cf` 1.1.0; compatibility date 2026-12-21): `/hello`; `/count/<company>`, which increments a SQLite-backed Durable Object named `company:<company>`; and `/rows`, which reads Neon's `notes` table as the company in the `x-company-id` test header (**toolkit only**: from step 20 the company always comes from the signed-in user).
- **Why the name decides whose counter it is:** the same name always reaches the same object and its storage, and a different name never does. Locally with `cf dev`: `demo-agency-a` counted 1, 2, 3, then `demo-it-b` counted 1.
- **Security fix:** `cf init` installed `vite-plus` 1.4.0, which `npm audit` flagged as critical (a network-exposed dev server permits remote code execution). With my OK it was raised to 1.11.1; `npm audit` now finds 0 vulnerabilities.
- **Neon project `postai-toolkit`** (Free plan, Postgres 18, region aws-us-west-2), with a table `notes (company_id, body)`: row-level security enabled **and forced**, one policy `USING` and `WITH CHECK` on `current_setting('app.company_id', true)`, and two made-up companies (`demo-agency-a`, `demo-it-b`), two made-up draft posts each.
- **A surprise, and the roles it led to:** Neon's own `neondb_owner` has `rolbypassrls = true` (checked in `pg_roles`), and so does any role made in the Neon console or CLI (through `neon_superuser`). No policy, forced or not, applies to them. So `neondb_owner` is used only for setup, and two roles were made with SQL, both `NOBYPASSRLS`: `toolkit_owner` owns the table, and `toolkit_worker` is the Worker's role (read and insert only).
- **One company per transaction:** `/rows` sends `set_config('app.company_id', <company>, true)` and the `select` in one transaction. `true` makes the setting local to that transaction, so it can't leak into another request.
- **Secrets:** the three connection strings are only in `.dev.vars` (git-ignored, checked with `git check-ignore`) and were never printed; `.dev.vars.example` holds placeholders. The table owner's string is given to the tests in `vitest.config.ts` and is never a binding of the deployed Worker.

### The tests that prove the wall

`npx vp test run`: 9 tests. The wall's three tests run twice, connected as the Worker's role and as the table owner:

1. a query as company A returns only A's rows;
2. a query as A that asks for company B's rows returns nothing;
3. a query with no company set returns nothing, not everything.

Plus `/hello`, the two counters, and `/rows` acting as A while asking for B.

| | As the table owner | As the Worker's role |
| --- | --- | --- |
| `FORCE ROW LEVEL SECURITY` removed | **all 3 failed**: A also saw B's rows, asking for B returned 2 rows, and no company returned all 4 | passed |
| `FORCE` put back | passed | passed |

The Worker's role passes even without `FORCE`, because it isn't the owner: `FORCE` only matters for the owner, so the owner's run is the proof. The tests were written before the database existed, but their first run passed (the failing run came from removing `FORCE`, as the step asks).

### Deploy, check, delete

- **Deploy:** the Worker needed its secret at its first deploy (Cloudflare can't set a secret on a Worker that doesn't exist yet). Setting secrets is blocked for my co-founder, so **I ran the deploy myself** in my own PowerShell, with `--secrets-file` built from `.dev.vars` and deleted right after; the value never appeared on screen or in the chat.
- **Check:** my co-founder called the deployed routes: `/hello` answered; `demo-agency-a` counted 1, 2 and `demo-it-b` counted 1; `/rows` as A returned only A's two rows, as A asking for B returned `[]`, and with no company returned `[]`. The Worker listed only the secret's name. I took `cloud.png` of `/rows` as A.
- **Delete:** I deleted the Worker (Cloudflare dashboard), the Neon project (Neon console) and `.dev.vars` myself, one at a time, and my co-founder checked each was gone (`cf workers list`, no Durable Object namespace, the URL answers 404; `neonctl projects list`; the file). I kept the $1 alert and the two CLI sign-ins on purpose, with my reasons. All of it is in `venture/toolkit/cloud-afternoon/CLEANUP.md`.

## Hurdles in this step

Recorded by my co-founder from what happened:

1. **Sign-in that didn't finish.** The first `cf auth login` ran hidden in the background, so I never saw its code and my "ho gaya" didn't sign it in. Run again in a visible terminal tab, it showed a code and a link; it signed in only after I pressed the final Approve.
2. **Broken global npm.** `npx` in PowerShell failed (`npx-cli.js` missing), so every command used the full path to Node's own `npx.cmd`, and the Neon CLI was run straight from npm's cache. Nothing new was downloaded for `cf` or `neonctl`.
3. **The alert the step names didn't fit.** `billing_usage_alert` is for Pro-plan add-ons; a `billing_budget_alert` covers my account's spend. My first question was whether a fresh account would avoid costs: it wouldn't, and the free plans already cost $0.
4. **A critical warning on day one.** `cf init` installed a `vite-plus` with a critical advisory; with my OK it was upgraded, and `npm audit` now finds 0 vulnerabilities.
5. **Neon's owner ignores the wall.** `neondb_owner` has BYPASSRLS, so `FORCE` would never have shown anything with it. Two roles made with SQL and `NOBYPASSRLS` fixed it, and this became a rule for step 18.
6. **The owner's string in the tests.** The test runtime saw only the Worker's own bindings, so the owner's tests failed until `vitest.config.ts` passed that string to the tests alone.
7. **A secret before the first deploy.** Cloudflare can't set a secret on a Worker that doesn't exist, and setting secrets is blocked for my co-founder. I first asked it to do it anyway; it explained why it wouldn't, and I ran one prepared line in my own PowerShell (it also explained how to open PowerShell and paste).
8. **A pasted answer.** My first explanation of the policy in the co-founder talk was pasted and looked AI-written; I then gave it in my own words.

## Talking it through

My co-founder first walked me through where each piece ran and gave rough costs (its estimates from the plans' published allowances, not a bill): **10 customers** fit the free plans ($0); **1,000 customers** would need Workers Paid ($5 a month, 10 million requests) and a paid Neon plan (very roughly $20 to $100 a month, depending on how long the database stays awake). **What breaks first:** probably Neon's 100 free compute-hours a month, then Workers' 100,000 free requests a day.

| Question | My answer | What my co-founder added |
| --- | --- | --- |
| Explain the policy `using (company_id = current_setting('app.company_id', true))`: what happens when no company is set, and why? | My first answer was pasted and looked AI-written, so it asked once for my own words: "Agar company ID set nahi hoti to database kisi bhi company ka data access nahi karne deta. Yani security ke liye default behaviour **access deny** hota hai." | One correction: the database gives no error and no "access denied"; it quietly returns **0 rows** (`rows: []`), so "nothing found" can also mean "no company was set" |
| Cloudflare emails that spend reached $1 while my budget is $0. What do I do first? | "dashboard khol kar dekhunga kharcha kis cheez se aaya" | Agreed. Billing → Billable Usage shows cost by day and product; on my account only R2 can cost money. Then stop or delete that resource, and if it could recur, set a spending limit, because an alert only tells, it doesn't stop |
| In step 18 the Worker connects by mistake with `neondb_owner`, the first connection string Neon's console shows. What happens to the tenant wall, and why? | "database owner RLS policies ko bypass kar sakta hai. Is wajah se ek company doosri company ka data bhi access kar sakti hai. Worker ke liye restricted database user use karna zaroori hai, owner account nahi." | Right, with one nuance: an ordinary owner is stopped by `FORCE`; `neondb_owner` is not, because it has **BYPASSRLS** (it read all 4 rows while RLS was forced). It proposed a rule; I accepted: the Worker never uses a BYPASSRLS role, and from step 18 a test checks `rolbypassrls = false`. The test isn't written yet, because the database is deleted and a test that can't run can't pass |

## Dr. Gilsdorf round 1, graded by my co-founder

| What | Grade out of 10 | Evidence |
| --- | --- | --- |
| Correctness | 9/10 | 9 of 9 tests pass; the owner's three wall tests failed with `FORCE` removed and passed with it back; the deployed `/rows` returned only A's rows, `[]` when A asked for B, and `[]` with no company (`cloud.png`); every deleted resource was checked as gone. Not 10: the step's tests were written before the database, but they were never seen failing before the code existed, only after `FORCE` was removed, and the Worker's-role run can't fail from `FORCE` alone |
| Safety and privacy | 9.5/10 | Billing alert set before anything was deployed; the three connection strings lived only in git-ignored `.dev.vars` and were never printed; I set the deployed secret myself; the Worker's role has `NOBYPASSRLS` and only read and insert rights; made-up companies only; everything deleted. Not 10: `cloud.png` shows my account's `workers.dev` subdomain, which looks like my email's name |
| Clarity for a reader | 9/10 | `CLEANUP.md` lists each resource, how it was deleted and how it was checked; the migration explains each line of the policy; these notes say who did what. No person other than me has read them |

Not checked: the code in Codex, and how the toolkit behaves under load.

## What I would do differently

Agli baar main shuru mein hi npm aur required tools check karunga, database ke liye separate secure roles banaunga aur deployment se pehle secrets properly configure karunga, taake beech mein problems na aayen.

## Practice

Practice: 10 of 10 (1 A, 2 C, 3 B, 4 C D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A)
Missed: none

Answered in one go before seeing the key; my co-founder's example of the answer format had only question marks in it. Domains covered: 4 (4.4, 4.7) and 1 (1.1).

## Reflection

Typed by me in the session, in my own words.

- _What I learned:_ Maine seekha ke database security mein RLS aur separate database roles bohat important hain. Owner account se connect hona security risk ban sakta hai.
- _What was hard, and how I got past it:_ Cloudflare sign-in aur npm commands mein problem aayi. Maine dobara sign-in kiya aur commands PowerShell mein manually run karke issues solve kiye.
- _What I will learn next on my own:_ Main database security, RLS policies aur Cloudflare Workers deployment ko practically aur achhi tarah seekhna chahta hoon.
