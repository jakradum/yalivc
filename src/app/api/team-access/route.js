import { NextResponse } from 'next/server';
import { getTeamUser } from '@/decks/auth';
import { TEAM_COOKIE } from '@/lib/teamSession';
import { setAccess } from '@/lib/access-admin';

// Team site only, for the people on ACCESS.access (src/lib/teamSession.js). Grants or
// removes LP portal and data room access for one email. Never deletes a record.
const NO_STORE = { 'Cache-Control': 'no-store' };

export async function POST(request) {
  const by = getTeamUser(request.cookies.get(TEAM_COOKIE)?.value, 'access');
  if (!by) return NextResponse.json({ error: 'Not allowed' }, { status: 401, headers: NO_STORE });
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400, headers: NO_STORE }); }
  const { email, name, lp, dr } = body || {};
  if (typeof lp !== 'boolean' || typeof dr !== 'boolean') return NextResponse.json({ error: 'lp and dr must be true or false' }, { status: 400, headers: NO_STORE });
  try {
    const person = await setAccess({ email, name, lp, dr, by });
    return NextResponse.json({ person }, { headers: NO_STORE });
  } catch (err) {
    const known = /valid email/.test(err.message);
    return NextResponse.json({ error: known ? err.message : 'Could not save, try again' }, { status: known ? 400 : 500, headers: NO_STORE });
  }
}
