# Cleanup: everything step 5 made, and how it was deleted

Every resource step 5 created in Cloudflare, Neon and on this computer. The founder deletes each one by hand, one at a time; the co-founder only checks that it is gone. Status is updated as each is done.

| # | Resource | Where | How to delete it | How we check it is gone | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Worker `postai-toolkit`, with its Durable Object class `CompanyCounter` (each company's counter and its SQLite storage) and its secret `DATABASE_URL` | Cloudflare | Dashboard: **Workers & Pages** → `postai-toolkit` → **Settings** → **Delete**, and type the name to confirm. Deleting the Worker deletes its Durable Object namespace, their stored data and its secret | `npx cf workers list` no longer shows `postai-toolkit`, and its `workers.dev` URL stops answering | **deleted 22 Dec 2026** by the founder in the dashboard; checked: not in `cf workers list`, no Durable Object namespace left, URL answers 404 |
| 2 | Neon project `postai-toolkit`: database `neondb`, table `notes` with the made-up rows, roles `toolkit_owner` and `toolkit_worker` | Neon | Console: open the project → **Settings** → **Delete project**, and type the name to confirm. Deleting the project deletes its branches, databases, roles and data | `neonctl projects list` no longer shows `postai-toolkit` | **deleted 22 Dec 2026** by the founder in the Neon console; checked: `neonctl projects list` shows 7 projects, none named `postai-toolkit` |
| 3 | `.dev.vars` (the three connection strings, which stop working once the Neon project is gone) | This computer, git-ignored | Delete the file `venture/toolkit/cloud-afternoon/.dev.vars` | The file no longer exists | **deleted 22 Dec 2026** by the founder; checked: the file no longer exists (`.dev.vars.example`, with placeholders only, stays) |
| 4 | Billing alert "PostAI budget alert 1 USD" | Cloudflare | Kept or deleted: the founder's choice | `npx cf alerting policies list` | **kept on purpose** (founder, 22 Dec 2026): "aage bhi kharche ka pata chalta rahe". It costs nothing and sends only an email |
| 5 | `cf` and `neonctl` sign-ins (tokens saved on this computer) | This computer | Kept or signed out: the founder's choice | `npx cf auth whoami` | **kept on purpose** (founder, 22 Dec 2026): "agle steps mein dobara sign in na karna pade". They live on this computer only, never in the repo |

Not deleted, on purpose: the code in this folder (it is the step's work and is committed), and `node_modules/` (git-ignored; it can be removed any time with no effect on anything online).

## Notes

- **Order matters a little.** The Worker is deleted before the Neon project, so nothing deployed is left pointing at a database that no longer exists; `.dev.vars` goes after the Neon project.
- **Neon's own `neondb_owner` role** has BYPASSRLS. It existed only inside the project, so deleting the project deletes it too.
