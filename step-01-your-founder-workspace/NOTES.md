# Step 1 — Your Founder Workspace: my notes

**Done when:** my `venture/` folder has a `CLAUDE.md` with the company's name, what it does and the rules every session follows, a decision log with its first dated decisions and a founder bio improved in graded rounds; Claude Code can't commit or push; and I have committed, tagged `step-01-done` and pushed it myself in GitHub Desktop.

## Least access: what Claude may do

Rules in `.claude/settings.local.json` (only mine, git-ignored, never committed), set on 16 December 2026:

- **Runs without asking:** reading and editing files; `npm test`, `npm run dev`, `npx vitest`, `npx cf dev`.
- **Asks me first:** `npm install`, because it brings other people's code onto my computer (changed from "runs without asking" on 20 December, as this step asks); any deploy, rollback or delete with `cf` or `wrangler`; remote D1 migrations; `rm`; `npm uninstall`.
- **Never:** `git commit`, `git push`, setting a secret with `cf` or `wrangler` (I set secrets myself, in my own terminal).
- **Proof:** Claude tried `git push --dry-run` and the rule refused it ("Permission … has been denied").

## Venture folder

Created `venture/CLAUDE.md` (the company, the rules, how you work with me), `venture/AGENTS.md` (points Codex to it), `venture/docs/decision-log.md` and `venture/evidence/.gitkeep`. The venture is **PostAI** (working name; first called the AI Marketing Agency), which I settled on during this step.

## Founder bio: Dr. Gilsdorf rounds

**My brief** (drafted by my co-founder at my request, from my own profile notes in earlier Claude sessions and my portfolio caption):

- **Outcome:** a one-page bio that makes an early customer, a domain expert or a grader trust that I can build the venture, and shows plainly what I can't do yet. (The three rounds graded an earlier draft, written for another venture idea. The role, expert, "why this company" and "what I haven't done" sections were rewritten for the AI Marketing Agency on 20 December and graded in round 4.)
- **Context:** full-stack developer building AI automation and agent systems, remote from Pakistan; forward-deployed AI automation engineer for a U.S. field-services company since April 2026 (five production Slack and Google Workspace systems and a live dashboard, 8+ technicians, 123 properties, two U.S. regions); founder of a small digital agency (2025, two local clients); GIAIC student (44 agent-engineering practice projects, 100+ reusable skills); solo, about 8 hours a week.
- **Format:** one page in Markdown: role, what I do today, what I have built, why this company, what I haven't done yet. Plain first person.
- **Constraints:** no invented achievement or number; no salary, phone, email, employer's or clients' names, or anyone else's details; untested beliefs labelled as beliefs.

**Weakest part of the brief:** context. It says what the five automations are built on, but not what work they do, so the bio can't give one concrete example without guessing.

Every grade is out of 10. The latest round: Clear 9.5/10, Specific 8.5/10, Honest 9.5/10.

| Round | Clear | Specific | Honest | What changed |
| --- | --- | --- | --- | --- |
| 1 | 8.5: good structure, but never says what the automations do | 8: real numbers (5 systems, 123 properties, 44 projects), no example of the work | 8.5: "OpenAI Agents SDK" and "daily" went past the source; "small businesses live in chat" stated as fact | First draft |
| 2 | 9 | 8: still no example (can't be added without my input) | 9.5: stack matches the source; the chat claim is now "my belief, still untested", tied to steps 11 and 12 | Fixed the stack line; rewrote "Why this company" |
| 3 | 9.5: role and expert split into two lines; plainer wording | 8 | 9.5 | Clarity edits only |
| 4 (PostAI version) | 9.5: says who it is for and what it does | 8.5: names the live app, two returning users and how one founder works today; still no example of what my day-job automations do | 9.5: says the users are classmates, the belief is untested and nobody has paid | Rewritten for PostAI; added the founder example |

**To reach 9.5 on Specific:** I add one sentence on what one of my production automations actually does. Done on 20 December 2026, during step 3: at my request my co-founder wrote it from my project's own description.

## Meeting my co-founder

**What happened.** I did the ten-question interview on two earlier ideas, then settled on the AI Marketing Agency, an app I had already started building. I asked my co-founder which idea it recommends, and accepted its answer (decision log, 20 December 2026). The answers about the earlier ideas no longer apply, so I removed them.

**What still holds from the interview:**

- My real edge is building automations that people rely on, not just building an app.
- I don't hesitate to talk to people I don't know.
- A promise of time ("I'll give it six months") is not a stop condition; a number and a date are.
- Ask people about the last time something happened, not what they would do.

**First signal for the AI Marketing Agency (20 December 2026, my own report):** two classmates, User A and User B, used my existing app. Their posts are still live on LinkedIn, and both came back to use it again without a reminder from me.

- _What it suggests:_ the app is useful enough for someone to return to.
- _What it doesn't show:_ that a stranger would use it, that a business would, or that anyone would pay. They know me, and I haven't interviewed them yet.
- _How the app gets used (my own experience; my classmates pointed out the picture problem too):_ give a topic, the AI writes the post, a button makes the picture, then post. The picture often had to be made again because it didn't look realistic. So the weak point looks like the **image**, not the text.
- _Next:_ ask each of them what made them open it the last time, and what they did before they had it.

**Interview, question 1 of 5, first customer:** founders of small agencies and IT companies; students could come second (decision log).

**Question 2 of 5, how a founder does it today:** one founder I know of has ChatGPT write the post and makes the picture on a separate platform, and that takes time (my own report, not an interview).

- _What it suggests:_ the real competitor is ChatGPT plus a picture tool, which a founder may already have. The possible advantage is one place and less time, not better writing.
- _What I don't know:_ how long it takes per post, how often they post, whether posts have ever brought a client, and whether saving that time is worth a monthly fee.

**Question 3 of 5, fear:** that LinkedIn restricts a user's account. It hasn't happened so far, but some people refused to try the app because of it (my own report). That makes it a sales objection, not only a worry.

My co-founder checked LinkedIn's own pages on 20 December 2026. This is a reading, not legal advice:

- _In our favour:_ LinkedIn's warnings are about bots, browser extensions, scrapers and tools that ask for a password. My app uses LinkedIn's own sign-in (OAuth) and official API, and LinkedIn documents the `w_member_social` permission for posting on a member's behalf ([prohibited software](https://www.linkedin.com/help/linkedin/answer/a1341387), [Share on LinkedIn](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin)).
- _Against us:_ the [API Terms of Use](https://www.linkedin.com/legal/l/api-terms-of-use) (last revised 13 December 2022), section 3.1, forbid using the APIs to automate posting, without defining it. Scheduled posts are the most exposed feature.
- _A risk to the business:_ section 1.4 says an app on the open programme must not rely on the APIs as a fundamental aspect of the business; otherwise it points to a vetted or partner programme.
- _Still open:_ whether a person approving each post is enough, and whether I need LinkedIn's partner programme. I must ask LinkedIn or a qualified adviser before I charge anyone, and never promise a customer "your account is 100% safe".
- _A possible safe route to test:_ the app writes the post and makes the picture, and the customer copies and publishes it themselves.

**Question 4 of 5, smallest test (my decision):** within 2 weeks, 3 founders use my existing app themselves, with no new features. It works if 2 of the 3 use it again. My co-founder's addition: only a return without a reminder from me counts.

**Question 5 of 5, checkpoint (my decision):** within 8 weeks, 3 founders are ready to pay; if not, I change the customer.

**What we agree on** (drafted by my co-founder, confirmed by me on 20 December 2026):

1. PostAI writes LinkedIn posts and pictures in a business's own voice; a person approves before anything is published.
2. The first customers are founders of small agencies and IT companies. The only users so far are two classmates, who came back without a reminder.
3. The real competitor is ChatGPT plus a separate picture tool. Our advantage has to be time saved, and pictures that need remaking spend it.
4. First test: 2 weeks, 3 founders, 2 come back. Checkpoint: 8 weeks, 3 founders ready to pay.
5. People fear for their LinkedIn account, so PostAI uses only the official sign-in and API and never promises safety.

**Three biggest unknowns** (confirmed):

1. Is the time saved worth a monthly fee to a founder who already has ChatGPT?
2. Do LinkedIn's API terms allow PostAI, scheduling above all, as a business?
3. Can the pictures be good enough the first time, and do founders even want AI pictures?

## Practice questions

**Score: 11/11** (19 December 2026). Domains of misses: none (all eleven are Domain 1).

Practice: 11 of 11 (no misses)

Answers: 1 B, 2 D, 3 A, 4 C D, 5 A, 6 B, 7 C, 8 B, 9 C, 10 D, 11 A

_How:_ one question at a time in Claude Code. I chose each answer before seeing the verdict and the explanation.

## What I would do differently

I would write the four-part brief myself, as the step asks, instead of asking my co-founder to draft it from my profile. It took my words and numbers correctly, but it couldn't know what my automations actually do, so the bio stayed at 8 on Specific. I would also settle on the venture before the interview, and bring what I had already built to my co-founder on the first day.

## Reflection

_What I learned:_ Maine seekha ke successful idea sirf naya hona zaroori nahi, balkay aisa hona chahiye jise real customers use karein aur dobara wapas aayein.

_What was hard, and how I got past it:_ Sab se mushkil idea select karna tha. Maine different ideas test kiye aur akhir mein PostAI choose kiya, kyun ke do log khud wapas aa kar usay use kar chuke thay.

_What I will learn next on my own:_ Main LinkedIn API ki policies aur restrictions detail mein seekhunga taake app ko safe aur platform rules ke mutabiq improve kar sakun.
