import { supabase, CAT_IMAGES_BUCKET } from './supabase';
import { markdownToHtml } from './markdown';
import { blogPosts as staticPosts, type BlogPost } from '@/data/blog';

/** Row in the `blog_posts` table (see supabase/blog_migration.sql). */
export interface BlogRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown
  image: string;
  image_alt: string;
  author: string;
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

/** Fields the admin editor works with. */
export interface BlogInput {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  imageAlt: string;
  author: string;
  published: boolean;
  publishedAt: string;
}

export const emptyBlogInput = (): BlogInput => ({
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  image: '',
  imageAlt: '',
  author: 'Royal Maine Coon Kittens',
  published: false,
  publishedAt: new Date().toISOString().slice(0, 10),
});

export const rowToInput = (r: BlogRow): BlogInput => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt,
  content: r.content,
  image: r.image,
  imageAlt: r.image_alt,
  author: r.author,
  published: r.published,
  publishedAt: r.published_at,
});

const inputToRow = (p: BlogInput) => ({
  slug: p.slug,
  title: p.title.trim(),
  excerpt: p.excerpt.trim(),
  content: p.content,
  image: p.image.trim(),
  image_alt: p.imageAlt.trim(),
  author: p.author.trim() || 'Royal Maine Coon Kittens',
  published: p.published,
  published_at: p.publishedAt,
});

/** A dashboard post converted to the shape the public blog pages use. */
export const rowToPost = (r: BlogRow): BlogPost => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  date: r.published_at,
  author: r.author,
  excerpt: r.excerpt,
  content: markdownToHtml(r.content),
  image: r.image,
  published: r.published,
});

/** Turns a title into a URL slug: "Maine Coon Price!" → "maine-coon-price". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

// ---------------------------------------------------------------------------
// Public reads
// ---------------------------------------------------------------------------

/** Published dashboard posts merged with the built-in posts, newest first. */
export async function fetchPublishedPosts(): Promise<BlogPost[]> {
  let dbPosts: BlogPost[] = [];
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false });
    if (error) throw error;
    dbPosts = (data as BlogRow[]).map(rowToPost);
  } catch {
    // Table not created yet or network issue: fall back to built-in posts only.
  }
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));
  return [...dbPosts, ...staticPosts.filter((p) => p.published && !dbSlugs.has(p.slug))].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

/** One published post by slug (dashboard first, then built-in). */
export async function fetchPublishedPost(slug: string): Promise<BlogPost | null> {
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    if (error) throw error;
    if (data) return rowToPost(data as BlogRow);
  } catch {
    /* fall through to built-in posts */
  }
  return staticPosts.find((p) => p.slug === slug && p.published) ?? null;
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

export async function fetchAllPostsAdmin(): Promise<BlogRow[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false });
  if (error) throw error;
  return data as BlogRow[];
}

export async function fetchPostAdmin(id: string): Promise<BlogRow | null> {
  const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return (data as BlogRow) ?? null;
}

/** Slugs already used by built-in posts can't be reused. */
export const builtInSlugs = new Set(staticPosts.map((p) => p.slug));

export async function saveBlogPost(p: BlogInput): Promise<BlogRow> {
  const row = inputToRow(p);
  const query = p.id
    ? supabase.from('blog_posts').update(row).eq('id', p.id).select().single()
    : supabase.from('blog_posts').insert(row).select().single();
  const { data, error } = await query;
  if (error) {
    if (error.code === '23505') throw new Error('Another post already uses this URL slug. Change the slug and save again.');
    if (error.code === '42P01') throw new Error('The blog table does not exist yet. Run supabase/blog_migration.sql in the Supabase SQL editor.');
    throw error;
  }
  return data as BlogRow;
}

export async function deleteBlogPost(id: string): Promise<void> {
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) throw error;
}

export async function setBlogPublished(id: string, published: boolean): Promise<void> {
  const { error } = await supabase.from('blog_posts').update({ published }).eq('id', id);
  if (error) throw error;
}

/** Upload a cover or inline image to the public bucket and return its URL. */
export async function uploadBlogImage(file: File, slug: string): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `blog/${slug || 'post'}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from(CAT_IMAGES_BUCKET)
    .upload(path, file, { cacheControl: '31536000', upsert: false });
  if (error) throw error;
  return supabase.storage.from(CAT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Asks Vercel to rebuild the site so the post gets static HTML, a sitemap
 * entry and an IndexNow ping. Returns a user-facing status message.
 */
export async function requestSiteRebuild(): Promise<{ ok: boolean; message: string }> {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return { ok: false, message: 'Not signed in.' };
    const res = await fetch('/api/rebuild', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    const body = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
    if (res.ok) return { ok: true, message: body.message ?? 'Site update started.' };
    return { ok: false, message: body.error ?? `Rebuild request failed (HTTP ${res.status}).` };
  } catch {
    return { ok: false, message: 'Could not reach the rebuild service.' };
  }
}
