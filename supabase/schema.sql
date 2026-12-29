-- Kalender: liegt im gemeinsamen Supabase-Projekt "quran-app", damit ein Konto für alle Apps reicht.
-- Pro Person zwei Zeilen: "planner" (Termine, Einstellungen, Notizen) und "stundenplan" (Starplan-Import).
create table public.planner_docs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  doc text not null check (doc = any (array['planner'::text,'stundenplan'::text])),
  json text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, doc)
);
alter table public.planner_docs enable row level security;
revoke all on public.planner_docs from anon, authenticated;
grant select, insert, update, delete on public.planner_docs to authenticated;
create policy "read own planner docs" on public.planner_docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own planner docs" on public.planner_docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own planner docs" on public.planner_docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own planner docs" on public.planner_docs for delete to authenticated using ((select auth.uid()) = user_id);
alter publication supabase_realtime add table public.planner_docs;
