import { misViewer, misFile, PRIVATE_HEADERS } from '@/lib/mis';
import { applyYaliStyle } from '@/lib/misTheme';

export const dynamic = 'force-dynamic';

// team.yali.vc/mis: the self-contained dashboard page, pointed at /api/mis/.
export async function GET(request) {
  const email = await misViewer();
  if (!email) return Response.redirect(new URL('/sign-in/?next=/mis/', request.url), 307);
  const html = await misFile('index.html');
  if (html === null) return new Response('The dashboard files have not been published yet', { status: 404, headers: PRIVATE_HEADERS });
  const page = applyYaliStyle(html, email).replace('<head>', "<head>\n<script>window.MIS_DATA_BASE='/api/mis/';window.MIS_LOGO_BASE='/api/mis/logos/';</script>");
  return new Response(page, { headers: { ...PRIVATE_HEADERS, 'Content-Type': 'text/html; charset=utf-8' } });
}
