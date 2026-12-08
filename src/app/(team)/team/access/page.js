import { requireTeamUser } from '@/decks/auth';
import { listAccessUsers } from '@/lib/access-admin';
import { SignOutButton } from '../_components/SignOutButton';
import { Breadcrumbs, TEAM } from '../_components/Breadcrumbs';
import s from '../travel/travel.module.css';
import { AccessManager } from './AccessManager';

export const metadata = { title: 'Portal access | Yali Team', robots: 'noindex, nofollow' };
export const dynamic = 'force-dynamic';

// Who can sign in to the LP portal and to the data room. Two separate permissions.
// Pranav, Sunil and Ajay only (ACCESS.access in src/lib/teamSession.js).
export default async function AccessPage() {
  const email = await requireTeamUser('access');
  let people = [];
  let failed = false;
  try { people = await listAccessUsers(); } catch { failed = true; }
  return (
    <div className={s.page}>
      <div className={s.bar}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="/team/"><img src="/favicon.svg" alt="Yali" /></a>
        <span className={s.divider} />
        <span className={s.barTitle}>Portal access</span>
        <span className={s.barRight}>{email}</span>
        <SignOutButton />
      </div>
      <Breadcrumbs trail={[TEAM, ['Portal access']]} />
      <main className={`${s.main} ${s.wide}`}>
        <h1 className={s.h1}>Portal access</h1>
        <p className={s.lede}>Who can sign in to the LP report portal and to the data room. They are separate permissions: having one does not give the other. Turning a person off keeps their record; Yali and Florintree addresses always get in.</p>
        {failed ? <p className={s.empty}>Could not load members right now.</p> : <AccessManager initial={people} />}
      </main>
    </div>
  );
}
