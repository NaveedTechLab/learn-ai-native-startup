import { neon } from "@neondatabase/serverless";

interface Env {
  DATABASE_URL: string;
}

export default {
  async fetch(_request: Request, env: Env): Promise<Response> {
    if (!env.DATABASE_URL) {
      return Response.json({ error: "DATABASE_URL is not set" }, { status: 500 });
    }

    const sql = neon(env.DATABASE_URL);
    const rows = await sql`select count(*)::int as row_count from bank_lines`;

    return Response.json({ table: "bank_lines", rows: rows[0].row_count });
  },
};
