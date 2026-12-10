import 'server-only';
import { cookies } from 'next/headers';
import { TEAM_COOKIE, verifyTeamSession, canAccess } from './teamSession';

// Portfolio MIS: the dashboard page and its JSON are read from OneDrive through
// Microsoft Graph, never kept in git, /public or Supabase (company figures are
// confidential). Every request re-checks the team session. MIS_GRAPH_* is the
// app registration for this, separate from MS_GRAPH_* (scheduler calendar).
const DRIVE = 'b!xTSYgBCdAU2YrwXTIyLJliZMx3CJW-RDoINsit6MaXwBsDhxehfJQqyxSX7t8NHr';
const SOURCE = 'Finance/Portfolio Investments - Data';
const OUTPUT = `${SOURCE}/MIS dashboard`; // the pipeline's site/ folder: index.html + data/
const ALLOWED = /^(index\.html|data\/(manifest\.json|[a-z0-9]+\/(company|\d{4}-\d{2}|FY\d{4}-\d{2})\.json))$/;

export async function misViewer() {
  const email = verifyTeamSession((await cookies()).get(TEAM_COOKIE)?.value);
  return email && canAccess('mis', email) ? email : null;
}

let cached; // { token, until }
async function token() {
  if (cached && Date.now() < cached.until) return cached.token;
  const { MIS_GRAPH_TENANT_ID: tenant, MIS_GRAPH_CLIENT_ID: id, MIS_GRAPH_CLIENT_SECRET: secret } = process.env;
  if (!tenant || !id || !secret) throw new Error('MIS_GRAPH_* is not configured');
  const res = await fetch(`https://login.microsoftonline.com/${tenant.trim()}/oauth2/v2.0/token`, {
    method: 'POST',
    body: new URLSearchParams({ client_id: id.trim(), client_secret: secret.trim(), grant_type: 'client_credentials', scope: 'https://graph.microsoft.com/.default' }),
    cache: 'no-store',
  });
  const body = await res.json();
  // Only the AADSTS code: the description can echo request details.
  if (!res.ok) throw new Error(`token ${res.status} ${body.error} ${String(body.error_description).split(':')[0]}`);
  cached = { token: body.access_token, until: Date.now() + (body.expires_in - 120) * 1000 };
  return cached.token;
}

const graph = async (path) => fetch(`https://graph.microsoft.com/v1.0/drives/${DRIVE}/${path}`, {
  headers: { Authorization: `Bearer ${await token()}` },
  cache: 'no-store',
});
const at = (path) => `root:/${path.split('/').map(encodeURIComponent).join('/')}:`;

export async function misFile(path) {
  if (!ALLOWED.test(path)) return null;
  const res = await graph(`${at(`${OUTPUT}/${path}`)}/content`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`OneDrive read → ${res.status}`);
  return res.text();
}

// What the app registration can actually do: its granted roles and whether it can
// see the two folders. Returns statuses and permission names only.
export async function misStatus() {
  try {
    const claims = JSON.parse(Buffer.from((await token()).split('.')[1], 'base64url').toString());
    const [source, output] = await Promise.all([SOURCE, OUTPUT].map(async (p) => (await graph(at(p))).status));
    return { token: 'ok', roles: claims.roles || [], sourceFolder: source, outputFolder: output };
  } catch (e) {
    return { error: e.message };
  }
}

export const PRIVATE_HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };
