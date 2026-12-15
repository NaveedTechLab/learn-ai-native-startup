create table if not exists bank_lines (
  id serial primary key,
  posted_on date not null,
  description text not null,
  amount_cents integer not null
);

insert into bank_lines (posted_on, description, amount_cents) values
  ('2026-12-01', 'Uber', 2550),
  ('2026-12-02', 'Coffee', 480),
  ('2026-12-03', 'Printer paper', 1200);
