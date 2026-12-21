// Runs a SQL file (or one statement with --sql "...") as the table OWNER (toolkit_owner),
// for migrations and the step's FORCE demo. Reads OWNER_DATABASE_URL from .dev.vars and
// never prints it.
//   node scripts/run-sql.mjs migrations/0001_notes.sql
//   node scripts/run-sql.mjs --sql "alter table notes no force row level security"
import { readFileSync } from "node:fs";
import { Pool, neonConfig } from "@neondatabase/serverless";

neonConfig.webSocketConstructor = WebSocket;

const url = readFileSync(new URL("../.dev.vars", import.meta.url), "utf8")
	.match(/^OWNER_DATABASE_URL=(.*)$/m)?.[1]
	.trim();
if (!url) throw new Error("OWNER_DATABASE_URL is missing from .dev.vars");

const [flag, arg] = process.argv.slice(2);
const sql = flag === "--sql" ? arg : readFileSync(flag, "utf8");

const pool = new Pool({ connectionString: url });
try {
	await pool.query(sql);
	console.log(`ok: ${flag === "--sql" ? arg : flag}`);
} finally {
	await pool.end();
}
