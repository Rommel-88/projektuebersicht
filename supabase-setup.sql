-- Projektübersicht: Datenbank einrichten
-- In Supabase: SQL Editor → New query → diesen Text einfügen → Run

create table if not exists public.docs (
  id          text primary key,          -- z. B. config/main, projects/<id>, sheets/<projekt>__<seite>
  kind        text not null check (kind in ('config','project','sheet')),
  project     text,                      -- Auftrags-ID bei Seiten (kind = 'sheet')
  data        jsonb not null,
  client      text,                      -- welches Browserfenster zuletzt geschrieben hat (für Live-Abgleich)
  updated_at  timestamptz not null default now(),
  updated_by  uuid default auth.uid()
);
create index if not exists docs_kind_project on public.docs (kind, project);

-- Zugriff nur für angemeldete Benutzer
revoke all on public.docs from anon;
grant select, insert, update, delete on public.docs to authenticated;
alter table public.docs enable row level security;
drop policy if exists "docs lesen"    on public.docs;
drop policy if exists "docs anlegen"  on public.docs;
drop policy if exists "docs aendern"  on public.docs;
drop policy if exists "docs loeschen" on public.docs;
create policy "docs lesen"    on public.docs for select to authenticated using (true);
create policy "docs anlegen"  on public.docs for insert to authenticated with check (true);
create policy "docs aendern"  on public.docs for update to authenticated using (true) with check (true);
create policy "docs loeschen" on public.docs for delete to authenticated using (true);

-- Live-Abgleich zwischen PC und Handy
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;
