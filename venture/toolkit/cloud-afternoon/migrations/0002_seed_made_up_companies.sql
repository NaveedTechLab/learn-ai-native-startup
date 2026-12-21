-- Two MADE-UP companies with made-up draft posts. No real business, person or customer data.
-- Each insert sets the company first, so WITH CHECK accepts it (FORCE applies to the owner too).

begin;
select set_config('app.company_id', 'demo-agency-a', true);
insert into notes (company_id, body) values
	('demo-agency-a', 'A draft: three lessons from our first design sprint'),
	('demo-agency-a', 'A draft: why we said no to a project');
commit;

begin;
select set_config('app.company_id', 'demo-it-b', true);
insert into notes (company_id, body) values
	('demo-it-b', 'B draft: how we cut cloud costs for a client'),
	('demo-it-b', 'B draft: hiring our second developer');
commit;
