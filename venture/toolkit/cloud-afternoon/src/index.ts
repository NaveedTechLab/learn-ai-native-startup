import { DurableObject, env, exports } from "cloudflare:workers";
import { readNotesAs } from "./notes.ts";

// A company id in a URL or header: lower-case letters, digits and dashes only.
const COMPANY_ID = /^[a-z0-9-]{1,40}$/;

// One counter per company. The object's NAME ("company:<id>") decides whose counter it is:
// the same name always reaches the same object and its storage, a different name never does.
export class CompanyCounter extends DurableObject {
	async increment(): Promise<number> {
		const current = (await this.ctx.storage.get<number>("count")) ?? 0;
		const next = current + 1;
		await this.ctx.storage.put("count", next);
		return next;
	}
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/hello") {
			return Response.json({ hello: "PostAI toolkit" });
		}

		const count = url.pathname.match(/^\/count\/([^/]+)$/);
		if (count) {
			const company = count[1];
			if (!COMPANY_ID.test(company)) {
				return Response.json({ error: "bad company id" }, { status: 400 });
			}
			const counter = exports.CompanyCounter.getByName(`company:${company}`);
			return Response.json({ company, count: await counter.increment() });
		}

		if (url.pathname === "/rows") {
			// TOOLKIT ONLY: the company comes from a test header. From step 20 on it always
			// comes from the signed-in user, never from anything the caller sends.
			const header = request.headers.get("x-company-id");
			const company = header && COMPANY_ID.test(header) ? header : null;
			const askFor = url.searchParams.get("company") ?? undefined;
			const rows = await readNotesAs(env.DATABASE_URL, company, askFor);
			return Response.json({ actingAs: company, rows });
		}

		return Response.json({ error: "not found" }, { status: 404 });
	},
} satisfies ExportedHandler;
