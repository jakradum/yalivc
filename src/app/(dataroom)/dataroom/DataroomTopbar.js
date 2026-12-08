import Link from 'next/link';
import { cookies } from 'next/headers';
import { LightMonogram } from '@/app/components/icons/lightMonogram';
import { verifySession } from '@/lib/session';
import styles from './dataroom.module.css';
import DataroomHamburger from './DataroomHamburger';

// Same top bar as the partners portal: menu at the left, monogram centred on the
// dashed blueprint grid, "Logged in as" chip at the right.
export default async function DataroomTopbar() {
  const cookieStore = await cookies();
  const session = cookieStore.get('dataroom-session')?.value;
  const email = session ? verifySession(session, 'dataroom') : null;

  return (
    <div className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <DataroomHamburger />
      </div>
      <Link href="/dataroom" className={styles.logo} aria-label="Yali Capital data room home">
        <LightMonogram />
      </Link>
      <div className={styles.topbarRight}>
        {email && (
          <span className={styles.loggedInAs}>
            <span className={styles.loggedInInitial} aria-hidden="true">{email.charAt(0).toUpperCase()}</span>
            <span className={styles.loggedInLabel}>Logged in as</span>
            <span className={styles.loggedInEmail}>{email}</span>
          </span>
        )}
      </div>
    </div>
  );
}
