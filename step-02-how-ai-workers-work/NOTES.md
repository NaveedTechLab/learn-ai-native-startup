# Step 2 notes: How AI Workers work

**Done when:** a tiny PostAI worker looks up a made-up business's brand voice with one tool, drafts one LinkedIn post, stops by itself on an answer or at a cap that the code enforces, records what each call cost, and passes its tests with no key.

## What was built

`venture/toolkit/tiny-worker/`, written by Claude Code at my request. The business in it (Cedar Lane Software) is made up, and nothing is published anywhere.

| File | What it does |
| --- | --- |
| `src/tool.ts` | The one tool, `lookupBrandVoice`, and the check on its input |
| `src/model.ts` | One model call, and what it cost |
| `src/worker.ts` | The loop and the two caps |
| `src/run.ts` | One real run; writes `trace.json` and the recorded answers |
| `test/worker.test.ts` | Six tests, with no key and no network |

## The real run (`trace.json`)

| Call | Input tokens | Output tokens | Cost at the paid price | Tool asked for | Why it stopped |
| --- | --- | --- | --- | --- | --- |
| 1 | 147 | 18 | $0.000089 | `lookupBrandVoice` | It wanted the tool |
| 2 | 233 | 99 | $0.000317 | none | It answered |

Total: about $0.0004, or 0.04 cents. Input grew from 147 to 233 tokens because the second call resends the conversation plus the tool's result.

**What the trace says about the caps:** the run used 2 of 5 calls and less than 1 percent of the five cents. With this cheap model and short answers, the turn cap would stop a stuck run long before the dollar cap does.

**What is weak in the draft:** it says calls go "straight to voicemail" and many patients "simply hang up" as if these were known facts, although the worker was told to use only facts it was given. An instruction didn't prevent that, so a person has to check every draft.

**Changed on 20 December 2026, during step 3:** I set the cap to 3 calls (decision log). The run above was made under the old cap of 5.

## Tests

- All six pass with the key removed from the environment.
- With the turn cap broken on purpose, the turn-cap test failed ("The turn cap did not stop the loop"). It passed again once the cap was restored.
- The recorded-run test proves the code handles that answer. It does not prove the model writes good posts.

## Where I differ from the step

The step asks for an Anthropic key in a Console workspace with a spending limit. I used Gemini's free tier, because my rule is $0 until the first paying client. So there is no Console workspace limit: that checklist item is **not met as written**. The caps in the code limit one run, not a month. The key is in my computer's environment, not in any file in this repo.

## The six words

- **Model:** Wo hai jo information samajhta aur jawab generate karta hai, lekin khud tools execute nahi kar sakta.
- **Token:** Text ka chhota tukda hai, aur mujhe is se farq parta hai kyunki API cost tokens par depend karti hai.
- **Tool:** Hamare code ne chalaya, AI ne sirf maanga tha.
- **Agent loop:** Har call purani baatein dobara bhejti hai, aur turn cap 5 calls par rokta hai.
- **MCP server:** Banane ke baad Claude aur ChatGPT dono wahi tool use kar sakte hain.
- **AI Worker:** Aam ChatGPT chat se alag hai kyunki uske paas defined job, tools, memory aur safety limits hoti hain.

## Dr. Gilsdorf round 1, graded by my co-founder

| What | Grade out of 10 | Evidence |
| --- | --- | --- |
| Loop and caps | 9.5/10 | Both caps are tested, and the turn-cap test was seen to fail when the cap was broken |
| Tests | 9/10 | No key and no network; only the turn cap was broken on purpose |
| The post itself | 7/10 | In the right tone and under 120 words, but states unsupported claims as facts |

## Talking it through

Five questions from my co-founder. The answers are mine; the last column is what it added.

| Question | My answer | What my co-founder added |
| --- | --- | --- |
| Who ran the tool, and why does it matter to a customer? | Tool hamare code ne chalaya, AI ne sirf maanga tha | I left out why it matters: our code can refuse, so approval must be checked in code, not asked for in a prompt |
| Who stops a stuck worker, and what does the customer get? | Turn cap rokega 5 calls par, customer ko saaf error mile | The dollar cap is the second stop, and a run can pass it by one call. A cap is a stop, not a cure: read the trace |
| Why did input tokens grow, and what would 10 calls do? | Har call purani baatein dobara bhejti hai, 10 calls par kharcha barhega | Input cost grows faster than the number of calls, so a tool should return only what is needed |
| How could customers use the tool inside Claude or ChatGPT? | MCP server banana parega, phir Claude aur ChatGPT dono use kar sakenge | The host runs the loop there, so our loop's caps don't apply: the server must enforce its own rules |
| What will PostAI do on its own, and what won't it do? | Post aur image khud banayega, approval ke baghair publish nahi karega | Also say that the founder must check the facts, and that we promise neither new clients nor a safe account |

This tiny worker only writes text. Pictures, approval and publishing are not in it.

## Practice questions

Practice: 11 of 11 (no misses)

Answers: 1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 B

## What I would do differently

Main shuru se clear limits aur proper testing set karunga, taake unnecessary API calls aur extra costs se bach sakun.

## Reflection

_What I learned:_ Maine seekha ke AI sirf tool call karne ki request karta hai, asal mein tool hamara code execute karta hai. Agent loop mein turn cap aur dollar cap lagana bhi zaroori hai.

_What was hard, and how I got past it:_ Sab se mushkil AI aur code ki responsibilities samajhna tha. Maine agent loop ka trace dekha aur samjha ke AI request karta hai aur code us request ko execute karta hai.

_What I will learn next on my own:_ Main MCP servers aur AI Workers mein tools integrate karna aur unki working detail mein seekhunga.
