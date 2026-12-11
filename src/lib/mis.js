import 'server-only';
import { cookies } from 'next/headers';
import { TEAM_COOKIE, verifyTeamSession, canAccess } from './teamSession';

// Portfolio MIS: the dashboard page and its JSON are read from the private
// Supabase bucket `mis`, never kept in git or /public (this repository is public
// and company figures are confidential). Source files stay in OneDrive. Every
// request re-checks the team session.
const BUCKET = 'mis';
const ALLOWED = /^(index\.html|data\/(manifest\.json|[a-z0-9]+\/(company|\d{4}-\d{2}|FY\d{4}-\d{2})\.json))$/;

export async function misViewer() {
  const email = verifyTeamSession((await cookies()).get(TEAM_COOKIE)?.value);
  return email && canAccess('mis', email) ? email : null;
}

export async function misFile(path) {
  if (!ALLOWED.test(path)) return null;
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) throw new Error('Supabase is not configured');
  const res = await fetch(`${url.trim().replace(/\/$/, '')}/storage/v1/object/${BUCKET}/${path}`, {
    headers: { apikey: key.trim(), Authorization: `Bearer ${key.trim()}` },
    cache: 'no-store',
  });
  // Storage answers a missing object with 400 or 404.
  if (res.status === 400 || res.status === 404) return null;
  if (!res.ok) throw new Error(`MIS read ${res.status}`);
  return res.text();
}

export const PRIVATE_HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };
