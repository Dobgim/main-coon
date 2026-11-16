/**
 * Triggers a production rebuild after an admin publishes or edits content, so
 * new blog posts (and kittens) get prerendered HTML, sitemap entries and an
 * IndexNow ping without anyone pushing code.
 *
 * Only signed-in admins can call it: the request must carry the admin's
 * Supabase access token, which is checked against Supabase Auth and the
 * `admins` table (readable only by the admin themself under RLS).
 *
 * Required environment variable (Vercel → Settings → Environment Variables):
 *   VERCEL_DEPLOY_HOOK_URL — from Vercel → Settings → Git → Deploy Hooks
 *                            (create one for the "master" branch).
 * Uses VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY, which the site already has.
 */
export const config = { runtime: 'edge' };

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  const hookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!supabaseUrl || !anonKey) return json(500, { error: 'Supabase settings are missing on the server.' });

  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return json(401, { error: 'Not signed in.' });

  // 1. Who is this?
  const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
  });
  if (!userRes.ok) return json(401, { error: 'Your session has expired. Sign in again.' });
  const user = (await userRes.json()) as { id?: string };
  if (!user.id) return json(401, { error: 'Not signed in.' });

  // 2. Are they an admin?
  const adminRes = await fetch(
    `${supabaseUrl}/rest/v1/admins?select=user_id&user_id=eq.${encodeURIComponent(user.id)}`,
    { headers: { apikey: anonKey, Authorization: `Bearer ${token}` } },
  );
  const rows = adminRes.ok ? ((await adminRes.json()) as unknown[]) : [];
  if (!rows.length) return json(403, { error: 'Only admins can update the live site.' });

  // 3. Rebuild.
  if (!hookUrl) {
    return json(501, {
      error: 'Saved. Automatic site updates are not set up yet (VERCEL_DEPLOY_HOOK_URL is missing), so search engines will see this on the next deploy.',
    });
  }
  const hookRes = await fetch(hookUrl, { method: 'POST' });
  if (!hookRes.ok) return json(502, { error: `Vercel did not accept the rebuild (HTTP ${hookRes.status}).` });

  return json(200, { message: 'Published. The live site is rebuilding and will be updated in about 1–2 minutes.' });
}
