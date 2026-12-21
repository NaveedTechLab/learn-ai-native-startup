-- Step 5: one shared table, and Postgres itself keeps each company to its own rows.
-- Run as toolkit_owner (scripts/run-sql.mjs), so it owns the table. Not as neondb_owner:
-- that role has BYPASSRLS, so no policy, forced or not, would ever apply to it.

create table if not exists notes (
	company_id text not null,
	body       text not null
);

-- Turn row-level security on: queries now see only rows a policy allows.
alter table notes enable row level security;
-- FORCE: the rules apply to the table's OWNER too. Without it, the owner reads every row.
alter table notes force row level security;

-- One policy for every command (select, insert, update, delete).
-- USING filters the rows a query can see or change; WITH CHECK refuses a row written for
-- another company. current_setting(..., true) returns NULL when nothing was set, and
-- "company_id = NULL" is never true, so a query with no company sees nothing.
drop policy if exists company_isolation on notes;
create policy company_isolation on notes
	for all
	using (company_id = current_setting('app.company_id', true))
	with check (company_id = current_setting('app.company_id', true));

-- The Worker's own role: it can log in, read and write notes, and has NO BYPASSRLS,
-- so the policy always applies to it. (Created by scripts/setup-roles.mjs with SQL: a role made
-- by the Neon console or CLI joins neon_superuser and would get BYPASSRLS.)
grant select, insert on notes to toolkit_worker;
