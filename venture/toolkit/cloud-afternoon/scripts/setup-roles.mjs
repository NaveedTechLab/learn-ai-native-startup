// One-time setup, run as Neon's ADMIN role (neondb_owner), which has BYPASSRLS and so is
// never used by the Worker or the tests. Creates two roles with NOBYPASSRLS:
//   toolkit_owner  - owns the notes table (FORCE ROW LEVEL SECURITY applies to it)
//   toolkit_worker - the Worker's role (not the owner, so RLS always applies)
// Their random passwords go straight into .dev.vars (git-ignored) and are never printed.
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { Pool, neonConfig } from "@neondatabase/serverless";

neonConfig.webSocketConstructor = WebSocket;
const file = new URL("../.dev.vars", import.meta.url);
const vars = readFileSync(file, "utf8");
const admin = vars.match(/^ADMIN_DATABASE_URL=(.*)$/m)?.[1].trim();
if (!admin) throw new Error("ADMIN_DATABASE_URL is missing from .dev.vars");

const pool = new Pool({ connectionString: admin });
const urlFor = (role, password) => {
	const url = new URL(admin);
	url.username = role;
	url.password = password;
	return url.toString();
};

const lines = [`ADMIN_DATABASE_URL=${admin}`];
try {
	for (const [role, variable] of [
		["toolkit_owner", "OWNER_DATABASE_URL"],
		["toolkit_worker", "DATABASE_URL"],
	]) {
		const password = randomBytes(24).toString("hex");
		const exists = (await pool.query("select 1 from pg_roles where rolname = $1", [role])).rowCount;
		await pool.query(
			`${exists ? "alter" : "create"} role ${role} with login nobypassrls password '${password}'`,
		);
		lines.push(`${variable}=${urlFor(role, password)}`);
		console.log(`ok: ${role} (${exists ? "password reset" : "created"}, nobypassrls)`);
	}
	await pool.query("grant usage, create on schema public to toolkit_owner");
	await pool.query("grant usage on schema public to toolkit_worker");
} finally {
	await pool.end();
}
writeFileSync(file, `${lines.join("\n")}\n`);
console.log("ok: .dev.vars updated (values not shown)");
