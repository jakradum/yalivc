import { withPortalCompanies, logoUrl } from '@/lib/misPortal';
import { misViewer, misFile, misListing, PRIVATE_HEADERS } from '@/lib/mis';

export const dynamic = 'force-dynamic';

// The dashboard's JSON: /api/mis/<file>.json → OneDrive <output folder>/data/<file>.json
export async function GET(_request, { params }) {
  const viewer = await misViewer();
  if (!viewer) return new Response('Sign in required', { status: 401, headers: PRIVATE_HEADERS });
  const path = (await params).path.join('/');
  if (path === 'listing' && viewer === 'pranav@yali.vc') return Response.json(await misListing(), { headers: PRIVATE_HEADERS });
  const logo = path.match(/^logos\/([a-z0-9]+)\.png$/);
  if (logo) {
    const url = await logoUrl(logo[1]);
    return url ? Response.redirect(new URL(url, _request.url), 302) : new Response('Not found', { status: 404 });
  }
  let body = await misFile(`data/${path}`);
  if (body !== null && path === 'manifest.json') body = await withPortalCompanies(body);
  if (body === null) return new Response('Not found', { status: 404, headers: PRIVATE_HEADERS });
  return new Response(body, { headers: { ...PRIVATE_HEADERS, 'Content-Type': 'application/json; charset=utf-8' } });
}
