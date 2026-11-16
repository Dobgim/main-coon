import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  fetchAllPostsAdmin,
  deleteBlogPost,
  setBlogPublished,
  requestSiteRebuild,
  type BlogRow,
} from '@/lib/blogDb';
import { blogPosts as builtInPosts } from '@/data/blog';
import { ArrowRightIcon, ClipboardIcon } from '@/components/Icons';

export default function BlogAdmin() {
  const [posts, setPosts] = useState<BlogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();
  const [notice, setNotice] = useState((location.state as { notice?: string } | null)?.notice ?? '');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setPosts(await fetchAllPostsAdmin());
      setError('');
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Failed to load posts.';
      setError(
        /blog_posts/.test(msg) || /does not exist/.test(msg)
          ? 'The blog table is not set up yet. Open Supabase → SQL Editor, paste the contents of supabase/blog_migration.sql and click Run.'
          : msg,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const afterChange = async () => {
    await load();
    const r = await requestSiteRebuild();
    setNotice(r.message);
  };

  const onDelete = async (p: BlogRow) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await deleteBlogPost(p.id);
      await afterChange();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const togglePublish = async (p: BlogRow) => {
    setBusy(true);
    try {
      await setBlogPublished(p.id, !p.published);
      await afterChange();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not change visibility.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-forest-800">Blog</h1>
          <p className="mt-1 text-muted">
            {loading ? 'Loading…' : `${posts.length} post${posts.length === 1 ? '' : 's'} written here`} — published posts appear on the live blog.
          </p>
        </div>
        <Link to="/admin/blog/new" className="btn-primary">
          Write a post <ArrowRightIcon className="h-5 w-5" />
        </Link>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      {notice && <p className="mt-4 rounded-xl bg-forest-50 px-4 py-3 text-sm font-medium text-forest-800">{notice}</p>}

      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-sand/50" />
          ))}
        </div>
      ) : posts.length === 0 && !error ? (
        <div className="card mt-8 flex flex-col items-center gap-4 px-6 py-16 text-center">
          <ClipboardIcon className="h-12 w-12 text-forest-300" />
          <p className="text-lg font-semibold text-forest-800">No posts written here yet</p>
          <p className="max-w-md text-sm text-muted">
            Write about new litters, kitten care, or questions buyers ask you. Each post becomes its own page that
            Google, Bing and AI assistants can find.
          </p>
          <Link to="/admin/blog/new" className="btn-primary">Write your first post</Link>
        </div>
      ) : posts.length > 0 ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-sand bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand/50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Post</th>
                <th className="hidden px-4 py-3 sm:table-cell">Date</th>
                <th className="px-4 py-3">Live</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-cream/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image || 'https://placehold.co/80x80?text=Post'}
                        alt={p.image_alt || p.title}
                        className="h-12 w-16 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-forest-800">{p.title}</p>
                        <p className="truncate text-xs text-muted">/blog/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-muted sm:table-cell">{p.published_at}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => togglePublish(p)}
                      disabled={busy}
                      title={p.published ? 'Tap to hide from the website' : 'Tap to publish to the website'}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 ${
                        p.published
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                          : 'bg-ember text-white hover:bg-ember-600'
                      }`}
                    >
                      {p.published ? 'Live ✓' : 'Publish'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      {p.published && (
                        <a href={`/blog/${p.slug}`} target="_blank" rel="noopener" className="btn-ghost px-3 py-1.5 text-xs">
                          View
                        </a>
                      )}
                      <Link to={`/admin/blog/${p.id}`} className="btn-ghost px-3 py-1.5 text-xs">
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => onDelete(p)}
                        disabled={busy}
                        className="rounded-full px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <p className="mt-8 text-sm text-muted">
        The site also has {builtInPosts.length} built-in guides written into the code. They stay on the blog alongside the
        posts you write here.
      </p>
    </div>
  );
}
