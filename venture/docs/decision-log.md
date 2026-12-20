# Decision log

One row per decision. **Who decided** is one of: me; an academy rail; an academy default I kept; the co-founder's suggestion I accepted.

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-16 | Start at step 1 and do every step in order, instead of skipping to step 7 | Skip the toolkit (all seven step 00 tests passed); do the toolkit | me | My AI co-founder ran the commands for tests 4 and 7, and I want to explain and defend that work myself at Defence 1 | Step 00 `NOTES.md` | Nothing now; already started |
| 2026-12-20 | **The venture is the AI Marketing Agency (working name):** AI writes and schedules a business's LinkedIn posts in its own voice, and a person approves each one. I stay on it through the last step | The academy's default venture, Ledger Desk (chosen 16 December); my marketplace idea, Worker360 (chosen later that day); the AI Marketing Agency, which I had already started building | me; I asked my co-founder which it recommends and accepted its answer | The AI does the work and a person approves it, which is what this academy teaches; it can start with one customer, while a marketplace needs two sides at once; I can reach possible customers myself; I already have a working app to learn from | My existing app. Two classmates published LinkedIn posts with it and came back without a reminder (my own report; people I know, not interviewed, not known to have paid). **No evidence yet from a paying customer or a stranger** | Step 7's eight tests fail, or I talk to five founders of small service businesses and none says posting on LinkedIn is a real problem, or all say ChatGPT already solves it. Then I narrow or change the customer first |
| 2026-12-20 | **First customer:** founders of small agencies and IT service companies. Students and job seekers are a possible second group, not the first | Agency and IT founders; students and job seekers, like the two classmates who already use the app; freelancers and consultants | me; the co-founder's suggestion I accepted | The app is easy to use, so a busy founder could use it without training; my co-founder's guess is that a new client is worth more to a founder than the monthly fee | None yet for founders: the only users so far are students | Five conversations with founders show posting isn't a real problem or they wouldn't pay, while students keep coming back and some would pay |
| 2026-12-20 | **First test:** within 2 weeks, 3 agency or IT founders use my existing app themselves, with no new features; it works if 2 of them use it again without a reminder | Founders use the app themselves; I make the posts by hand and send them | me (the number, the method and the success sign); the 2 weeks and "without a reminder" are the co-founder's suggestions | The app already exists, so a real return visit tells me more than an opinion | None yet | Fewer than 2 come back: I ask why they stopped before I build anything |
| 2026-12-20 | **Name:** PostAI (working name), instead of "AI Marketing Agency" | AI Marketing Agency; PostAI | me; the co-founder's suggestion I accepted | It is short, and the live app already uses it, so customers see one name | None: I haven't checked whether another company uses the name or owns a trademark | The name is taken, or founders find it confusing |
| 2026-12-20 | **Checkpoint:** within 8 weeks, 3 founders say in writing that they will pay for PostAI; if not, I change the customer | Change the customer; change the features; change the price | me (the number, the time and the action); "in writing, no money taken yet" is the co-founder's suggestion | A number and a date, fixed in advance, stop hope or tiredness from deciding later | None yet | LinkedIn's API terms turn out to forbid what PostAI does: then I change the product first, whatever the founders say |
| 2026-12-20 | **Step 2: tiny worker's caps:** at most 5 model calls and 5 US cents per run | Not weighed by me yet: I asked my co-founder to choose, and it kept the academy's example instead of deciding for me | an academy default I kept | A normal run needs about two calls, and the caps stop a confused run | First real run (`toolkit/tiny-worker/trace.json`): 2 calls and $0.0004, under 1 percent of the dollar cap | The trace shows normal runs reach a cap, or the caps leave far more room than a run needs |
| 2026-12-20 | **Step 2: model for the toolkit:** Gemini 3.5 Flash-Lite on the free tier, instead of a paid Claude key | Claude with a Console workspace and spending limit (the step's default); Gemini's free tier | the co-founder's suggestion I accepted | My rule is $0 until the first paying client, and I already have the key | Step 00, test 7: 5 of 5 on an easy set | Its posts are too weak, or real customer data is involved: the free tier may be used for training, so only made-up data goes there |

## Where we stand after step 1 (confirmed 20 December 2026)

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
