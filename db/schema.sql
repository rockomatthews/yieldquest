-- Quests table
create table if not exists public.quests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('daily','weekly')),
  reward_xp integer not null default 0,
  active boolean not null default true,
  created_at timestamp with time zone default now()
);

-- Leaderboard table
create table if not exists public.leaderboard (
  wallet text primary key,
  username text,
  guild text,
  xp integer not null default 0,
  updated_at timestamp with time zone default now()
);


