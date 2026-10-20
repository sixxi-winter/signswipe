-- Run once in the Supabase SQL editor. Each user can access only their saved signs.
create table if not exists public.saved_signs (
  user_id uuid not null references auth.users(id) on delete cascade,
  sign_id text not null check (char_length(sign_id) between 1 and 100),
  saved_at timestamptz not null default now(),
  primary key (user_id, sign_id)
);
alter table public.saved_signs enable row level security;
revoke all on public.saved_signs from anon;
grant select, insert, delete on public.saved_signs to authenticated;
create policy "Read own signs" on public.saved_signs for select to authenticated using ((select auth.uid()) = user_id);
create policy "Save own signs" on public.saved_signs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Remove own signs" on public.saved_signs for delete to authenticated using ((select auth.uid()) = user_id);
