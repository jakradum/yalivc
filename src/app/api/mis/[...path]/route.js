import { misViewer, misFile, misStatus, PRIVATE_HEADERS } from '@/lib/mis';

export const dynamic = 'force-dynamic';

// The dashboard's JSON: /api/mis/<file>.json → OneDrive <output folder>/data/<file>.json
export async function GET(_request, { params }) {
  const viewer = await misViewer();
  if (!viewer) return new Response('Sign in required', { status: 401, headers: PRIVATE_HEADERS });
  const path = (await params).path.join('/');
  if (path === 'status' && viewer === 'pranav@yali.vc') return Response.json(await misStatus(), { headers: PRIVATE_HEADERS });
  const body = await misFile(`data/${path}`);
  if (body === null) return new Response('Not found', { status: 404, headers: PRIVATE_HEADERS });
  return new Response(body, { headers: { ...PRIVATE_HEADERS, 'Content-Type': 'application/json; charset=utf-8' } });
}
