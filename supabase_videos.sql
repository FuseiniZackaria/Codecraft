-- Videos shown on the website, managed from Admin > Videos.
-- Run once in the Supabase SQL Editor, after supabase_security.sql
-- (it uses public.is_admin()).
--
-- One row per place on the site that shows a video, e.g.
-- 'whatsapp-agent-demo' for the demo in the Services section.
-- The files themselves go in the "images" storage bucket, under videos/.

create table if not exists public.site_videos (
  key text primary key,
  url text not null check (url ~* '^https://'),
  updated_at timestamp with time zone default now()
);

alter table public.site_videos enable row level security;

drop policy if exists "Public read site videos" on public.site_videos;
drop policy if exists "Admin manage site videos" on public.site_videos;

-- Anyone can read which video to show.
create policy "Public read site videos" on public.site_videos
  for select using (true);

-- Only admins (public.admin_users) can change them.
create policy "Admin manage site videos" on public.site_videos
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
