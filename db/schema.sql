-- Applied to Supabase Postgres (SQL editor) and to a local Postgres for tests.
-- Tables are reachable only through the server's connection string; RLS is on with no
-- policies, so the public anon key can read and write nothing here.

create table if not exists llm_spend (
  day date primary key,
  usd numeric(12, 6) not null default 0
);

create table if not exists rate_hits (
  ip_hash text not null,
  window_start timestamptz not null,
  hits int not null default 0,
  primary key (ip_hash, window_start)
);

alter table llm_spend enable row level security;
alter table rate_hits enable row level security;

-- Atomically reserve the worst-case cost of one call. Returns false when the cap would be
-- exceeded. One UPDATE with the cap in its WHERE clause: concurrent callers serialise on the row.
create or replace function reserve_spend(p_day date, p_est numeric, p_cap numeric)
returns boolean language plpgsql as $$
begin
  insert into llm_spend (day) values (p_day) on conflict (day) do nothing;
  update llm_spend set usd = usd + p_est where day = p_day and usd + p_est <= p_cap;
  return found;
end $$;

-- After the call, replace the reserved estimate with the real cost (refunds the difference).
create or replace function settle_spend(p_day date, p_est numeric, p_actual numeric)
returns void language sql as $$
  update llm_spend set usd = greatest(0, usd - p_est + p_actual) where day = p_day;
$$;

-- Fixed-window counter. Returns true while the caller is within p_max hits for the window.
create or replace function take_rate_slot(p_hash text, p_window timestamptz, p_max int)
returns boolean language plpgsql as $$
declare n int;
begin
  insert into rate_hits (ip_hash, window_start, hits) values (p_hash, p_window, 1)
  on conflict (ip_hash, window_start) do update set hits = rate_hits.hits + 1
  returning hits into n;
  return n <= p_max;
end $$;
