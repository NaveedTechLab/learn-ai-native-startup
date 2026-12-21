import { neon } from "@neondatabase/serverless";

export type Note = { company_id: string; body: string };

/**
 * Reads the notes table as one company, inside ONE transaction:
 * 1. set_config('app.company_id', <company>, true) — `true` makes it local to this transaction,
 *    so it can never leak into another request that reuses the connection.
 * 2. select the rows. Row-level security filters them; the code adds no WHERE company_id.
 *
 * `company` null means "no company set": the policy then matches nothing.
 * `askFor` lets a test ask for another company's rows on purpose (the wall must still hold).
 */
export async function readNotesAs(
	databaseUrl: string,
	company: string | null,
	askFor?: string,
): Promise<Note[]> {
	const sql = neon(databaseUrl);
	const read = askFor
		? sql`select company_id, body from notes where company_id = ${askFor} order by body`
		: sql`select company_id, body from notes order by body`;

	if (company === null) {
		const [rows] = await sql.transaction([read]);
		return rows as Note[];
	}
	const [, rows] = await sql.transaction([
		sql`select set_config('app.company_id', ${company}, true)`,
		read,
	]);
	return rows as Note[];
}
