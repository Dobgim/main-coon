import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  builtInSlugs,
  emptyBlogInput,
  fetchPostAdmin,
  requestSiteRebuild,
  rowToInput,
  saveBlogPost,
  slugify,
  uploadBlogImage,
  type BlogInput,
} from '@/lib/blogDb';
import { markdownToHtml, markdownToText } from '@/lib/markdown';
import { fitDescription, fitTitle } from '@/lib/seoText';
import { site } from '@/data/site';

type Wrap = { before: string; after?: string; placeholder: string; line?: boolean };

const TOOLBAR: Array<{ label: string; title: string; wrap: Wrap }> = [
  { label: 'H2', title: 'Section heading', wrap: { before: '## ', placeholder: 'Section heading', line: true } },
  { label: 'H3', title: 'Sub-heading', wrap: { before: '### ', placeholder: 'Sub-heading', line: true } },
  { label: 'B', title: 'Bold', wrap: { before: '**', after: '**', placeholder: 'bold text' } },
  { label: 'I', title: 'Italic', wrap: { before: '*', after: '*', placeholder: 'italic text' } },
  { label: '• List', title: 'Bullet list', wrap: { before: '- ', placeholder: 'List item', line: true } },
  { label: '1. List', title: 'Numbered list', wrap: { before: '1. ', placeholder: 'First step', line: true } },
  { label: '“ Quote', title: 'Quote', wrap: { before: '> ', placeholder: 'Quote', line: true } },
  { label: 'Link', title: 'Link', wrap: { before: '[', after: '](/cats)', placeholder: 'link text' } },
];

export default function BlogForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [form, setForm] = useState<BlogInput>(emptyBlogInput);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const inlineImageRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    fetchPostAdmin(id)
      .then((row) => {
        if (!row) {
          setError('Post not found.');
          return;
        }
        setForm(rowToInput(row));
        setSlugTouched(true);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load post.'))
      .finally(() => setLoading(false));
  }, [id]);

  const set = <K extends keyof BlogInput>(key: K, value: BlogInput[K]) => setForm((f) => ({ ...f, [key]: value }));

  const onTitle = (title: string) =>
    setForm((f) => ({ ...f, title, slug: slugTouched ? f.slug : slugify(title) }));

  /** Insert Markdown around the selection in the content box. */
  const applyFormat = ({ before, after = '', placeholder, line }: Wrap) => {
    const el = contentRef.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end, value } = el;
    const selected = value.slice(start, end) || placeholder;
    const needsBreak = line && start > 0 && value[start - 1] !== '\n' ? '\n' : '';
    const inserted = line
      ? selected.split('\n').map((l) => `${before}${l}`).join('\n')
      : `${before}${selected}${after}`;
    const next = value.slice(0, start) + needsBreak + inserted + value.slice(end);
    set('content', next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + needsBreak.length + inserted.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    setError('');
    try {
      return await uploadBlogImage(file, form.slug || slugify(form.title));
    } catch (e) {
      setError(e instanceof Error ? `Image upload failed: ${e.message}` : 'Image upload failed.');
      return '';
    } finally {
      setUploading(false);
    }
  };

  const onCoverFile = async (file?: File) => {
    if (!file) return;
    const url = await uploadImage(file);
    if (url) setForm((f) => ({ ...f, image: url, imageAlt: f.imageAlt || f.title }));
  };

  const onInlineImage = async (file?: File) => {
    if (!file) return;
    const url = await uploadImage(file);
    if (url) applyFormat({ before: `![${form.title || 'Maine Coon kitten'}](${url})`, placeholder: '', line: true });
  };

  // --- SEO helpers -----------------------------------------------------------
  const seoTitle = fitTitle(form.title || 'Post title', site.name);
  const seoDescription = fitDescription(form.excerpt || 'Your summary appears here in Google and Bing results.');
  const html = useMemo(() => markdownToHtml(form.content), [form.content]);
  const words = useMemo(() => markdownToText(form.content).split(' ').filter(Boolean).length, [form.content]);

  const checks: Array<{ ok: boolean; text: string }> = [
    { ok: form.title.length >= 30 && form.title.length <= 65, text: `Title is 30–65 characters (now ${form.title.length})` },
    { ok: form.excerpt.length >= 70 && form.excerpt.length <= 155, text: `Summary is 70–155 characters (now ${form.excerpt.length})` },
    { ok: /maine coon/i.test(form.title), text: 'Title includes "Maine Coon"' },
    { ok: /evansville|indiana|kentucky|tri-state|\bin\b|\bky\b/i.test(`${form.title} ${form.excerpt}`), text: 'Title or summary mentions a place (e.g. Evansville, IN)' },
    { ok: Boolean(form.image && form.imageAlt), text: 'Cover image with a description (alt text)' },
    { ok: words >= 300, text: `At least 300 words (now ${words})` },
    { ok: /^#{2,3}\s/m.test(form.content), text: 'Uses at least one heading (H2)' },
    { ok: /\]\(\/(cats|blog|maine-coon-kittens|contact)/.test(form.content), text: 'Links to another page on the site (e.g. /cats)' },
  ];

  const slugProblem = !form.slug
    ? 'Add a URL slug.'
    : builtInSlugs.has(form.slug)
      ? 'A built-in guide already uses this URL. Choose another slug.'
      : '';

  const onSave = async (publish: boolean) => {
    setError('');
    if (!form.title.trim()) return setError('Add a title.');
    if (slugProblem) return setError(slugProblem);
    if (publish && !form.excerpt.trim()) return setError('Add a short summary before publishing; it is what Google shows.');
    if (publish && !form.content.trim()) return setError('Write the post before publishing.');

    setSaving(true);
    try {
      await saveBlogPost({ ...form, published: publish });
      const wasOrIsLive = publish || form.published;
      const rebuild = wasOrIsLive ? await requestSiteRebuild() : null;
      navigate('/admin/blog', {
        replace: true,
        state: { notice: rebuild?.message ?? 'Draft saved.' },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="h-64 animate-pulse rounded-2xl bg-sand/50" />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/admin/blog" className="text-sm font-semibold text-forest hover:text-ember-600">
            ← All posts
          </Link>
          <h1 className="mt-1 text-3xl font-extrabold text-forest-800">{editing ? 'Edit post' : 'Write a post'}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onSave(false)} disabled={saving || uploading} className="btn-ghost disabled:opacity-60">
            {form.published ? 'Unpublish & save as draft' : 'Save draft'}
          </button>
          <button type="button" onClick={() => onSave(true)} disabled={saving || uploading} className="btn-primary disabled:opacity-60">
            {saving ? 'Saving…' : form.published ? 'Update live post' : 'Publish'}
          </button>
        </div>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Title, slug, summary */}
          <section className="card space-y-4 p-6">
            <Field label="Title" hint="Lead with what people search, e.g. “Maine Coon Kitten Prices in Indiana (2026)”">
              <input className="input" value={form.title} onChange={(e) => onTitle(e.target.value)} placeholder="Post title" />
            </Field>
            <Field label="URL" hint={slugProblem || `royalmainecoonkiten.com/blog/${form.slug || '…'}`}>
              <input
                className="input"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set('slug', slugify(e.target.value));
                }}
                placeholder="maine-coon-kitten-prices-indiana"
              />
            </Field>
            <Field label="Summary (shown in Google, Bing and on the blog page)" hint={`${form.excerpt.length}/155 characters`}>
              <textarea
                className="input min-h-[90px]"
                value={form.excerpt}
                maxLength={200}
                onChange={(e) => set('excerpt', e.target.value)}
                placeholder="One or two sentences that answer the reader's question and mention Evansville, IN."
              />
            </Field>
          </section>

          {/* Content */}
          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-forest-800">Post</h2>
              <div className="flex rounded-full bg-sand/60 p-1 text-sm font-semibold">
                {(['write', 'preview'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-full px-4 py-1.5 capitalize ${tab === t ? 'bg-white text-forest-800 shadow-soft' : 'text-muted'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {tab === 'write' ? (
              <>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TOOLBAR.map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      title={b.title}
                      onClick={() => applyFormat(b.wrap)}
                      className="rounded-lg border border-sand bg-white px-3 py-1.5 text-xs font-bold text-forest-800 hover:bg-forest-50"
                    >
                      {b.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => inlineImageRef.current?.click()}
                    disabled={uploading}
                    className="rounded-lg border border-sand bg-white px-3 py-1.5 text-xs font-bold text-forest-800 hover:bg-forest-50 disabled:opacity-60"
                  >
                    {uploading ? 'Uploading…' : '+ Image'}
                  </button>
                  <input
                    ref={inlineImageRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      onInlineImage(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </div>
                <textarea
                  ref={contentRef}
                  className="input mt-3 min-h-[420px] font-mono text-sm leading-relaxed"
                  value={form.content}
                  onChange={(e) => set('content', e.target.value)}
                  placeholder={'Start with a short answer to the question in your title.\n\n## A section heading\n\nWrite a paragraph here. Leave an empty line between paragraphs.\n\n- A bullet point\n- Another bullet point\n\nSee our [available kittens](/cats).'}
                />
                <p className="mt-2 text-xs text-muted">
                  {words} words · Use the buttons above to format. Empty line = new paragraph.
                </p>
              </>
            ) : (
              <article className="prose mt-6" dangerouslySetInnerHTML={{ __html: html || '<p>Nothing written yet.</p>' }} />
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <section className="card space-y-4 p-6">
            <h2 className="text-lg font-extrabold text-forest-800">Cover image</h2>
            {form.image ? (
              <img src={form.image} alt={form.imageAlt} className="aspect-video w-full rounded-xl object-cover" />
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-xl bg-sand/50 text-sm text-muted">No image yet</div>
            )}
            <label className="btn-ghost w-full cursor-pointer justify-center">
              {uploading ? 'Uploading…' : form.image ? 'Replace image' : 'Upload image'}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => onCoverFile(e.target.files?.[0])} />
            </label>
            <Field label="Image description (alt text)" hint="Describe the photo with keywords, e.g. “Silver tabby Maine Coon kitten in Evansville, IN”">
              <input className="input" value={form.imageAlt} onChange={(e) => set('imageAlt', e.target.value)} />
            </Field>
          </section>

          <section className="card space-y-4 p-6">
            <h2 className="text-lg font-extrabold text-forest-800">Details</h2>
            <Field label="Publish date">
              <input type="date" className="input" value={form.publishedAt} onChange={(e) => set('publishedAt', e.target.value)} />
            </Field>
            <Field label="Author">
              <input className="input" value={form.author} onChange={(e) => set('author', e.target.value)} />
            </Field>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-extrabold text-forest-800">Google preview</h2>
            <div className="mt-3 rounded-xl border border-sand bg-white p-4">
              <p className="truncate text-xs text-emerald-700">royalmainecoonkiten.com › blog › {form.slug || '…'}</p>
              <p className="mt-1 text-[1.05rem] font-medium leading-snug text-[#1a0dab]">{seoTitle}</p>
              <p className="mt-1 text-sm leading-snug text-[#4d5156]">{seoDescription}</p>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-extrabold text-forest-800">SEO checklist</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {checks.map((c) => (
                <li key={c.text} className="flex items-start gap-2">
                  <span className={`mt-0.5 font-bold ${c.ok ? 'text-emerald-600' : 'text-amber-500'}`}>{c.ok ? '✓' : '○'}</span>
                  <span className={c.ok ? 'text-ink/80' : 'text-ink'}>{c.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">
              {checks.filter((c) => c.ok).length}/{checks.length} done. You can publish anytime; ticking these helps the post rank.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-forest-800">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}
