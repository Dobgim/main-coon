-- =============================================================================
-- Blog posts written from the admin dashboard.
-- Run once in Supabase → SQL Editor. Safe to re-run.
-- Requires public.is_admin() from schema.sql.
-- =============================================================================

create table if not exists public.blog_posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  excerpt       text not null default '',
  content       text not null default '',          -- Markdown
  image         text not null default '',          -- cover image URL
  image_alt     text not null default '',
  author        text not null default 'Royal Maine Coon Kittens',
  published     boolean not null default false,
  published_at  date not null default current_date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists blog_posts_published_at_idx
  on public.blog_posts (published_at desc);

-- Keep updated_at current on every edit.
create or replace function public.touch_blog_post()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before update on public.blog_posts
  for each row execute function public.touch_blog_post();

-- Row Level Security: anyone can read published posts; only admins can write.
alter table public.blog_posts enable row level security;

drop policy if exists "blog public read" on public.blog_posts;
create policy "blog public read" on public.blog_posts
  for select using (published = true or public.is_admin());

drop policy if exists "blog admin all" on public.blog_posts;
create policy "blog admin all" on public.blog_posts
  for all using (public.is_admin()) with check (public.is_admin());

-- Cover images are uploaded to the existing public "cat-images" bucket under
-- the blog/ folder, so no new storage policies are needed.
