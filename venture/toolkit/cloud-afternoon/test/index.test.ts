import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";
import { readNotesAs } from "../src/notes.ts";

// Made-up companies only (see migrations/0002_seed_made_up_companies.sql).
const A = "demo-agency-a";
const B = "demo-it-b";

const testEnv = env as unknown as { DATABASE_URL: string; OWNER_DATABASE_URL: string };

describe("/hello and the Durable Object", () => {
	it("says hello", async () => {
		const response = await exports.default.fetch("https://toolkit.test/hello");
		expect(response.status).toBe(200);
	});

	it("keeps each company's counter apart: the name decides whose counter it is", async () => {
		const call = async (company: string) =>
			((await (await exports.default.fetch(`https://toolkit.test/count/${company}`)).json()) as {
				count: number;
			}).count;
		expect(await call("counter-a")).toBe(1);
		expect(await call("counter-a")).toBe(2);
		expect(await call("counter-b")).toBe(1);
	});
});

// The wall, proven twice: as the Worker's own role, and as the table OWNER.
// The owner run is the one that fails when FORCE ROW LEVEL SECURITY is removed.
for (const [who, url] of [
	["the Worker's role", () => testEnv.DATABASE_URL],
	["the table owner", () => testEnv.OWNER_DATABASE_URL],
] as const) {
	describe(`tenant wall, connected as ${who}`, () => {
		it("a query as company A returns only A's rows", async () => {
			const rows = await readNotesAs(url(), A);
			expect(rows.length).toBeGreaterThan(0);
			expect(rows.every((row) => row.company_id === A)).toBe(true);
		});

		it("a query as A that asks for company B's rows returns nothing", async () => {
			expect(await readNotesAs(url(), A, B)).toEqual([]);
		});

		it("a query with no company set returns nothing, not everything", async () => {
			expect(await readNotesAs(url(), null)).toEqual([]);
		});
	});
}

describe("/rows route", () => {
	it("acting as A shows only A, even when it asks for B", async () => {
		const response = await exports.default.fetch(`https://toolkit.test/rows?company=${B}`, {
			headers: { "x-company-id": A },
		});
		expect(((await response.json()) as { rows: unknown[] }).rows).toEqual([]);
	});
});
