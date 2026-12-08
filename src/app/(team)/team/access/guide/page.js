/* eslint-disable @next/next/no-img-element */
import { requireTeamUser } from '@/decks/auth';
import { SignOutButton } from '../../_components/SignOutButton';
import { Breadcrumbs, TEAM } from '../../_components/Breadcrumbs';
import s from '../../travel/travel.module.css';
import { IMAGES } from './guideImages';

export const metadata = { title: 'How to add members | Yali Team', robots: 'noindex, nofollow' };
export const dynamic = 'force-dynamic';

const shot = { width: '100%', border: '1px solid #363636', display: 'block', margin: '12px 0 0' };
const step = { fontFamily: 'var(--font-jetbrains-mono, monospace)', fontSize: 15, margin: '0 0 6px' };

export default async function AccessGuide() {
  const email = await requireTeamUser('access');
  return (
    <div className={s.page}>
      <div className={s.bar}>
        <a href="/team/"><img src="/favicon.svg" alt="Yali" /></a>
        <span className={s.divider} />
        <span className={s.barTitle}>How to add members</span>
        <span className={s.barRight}>{email}</span>
        <SignOutButton />
      </div>
      <Breadcrumbs trail={[TEAM, ['Portal access', '/team/access/'], ['How to add members']]} />
      <main className={`${s.main} ${s.wide}`}>
        <h1 className={s.h1}>How to add members</h1>
        <p className={s.lede}>Give someone access to the LP report portal, the data room, or both. The two are separate: having one does not give the other.</p>

        <section className={s.card}>
          <h2 className={step}>1. Open the page</h2>
          <p className={s.meta}>Go to <a href="/team/access/">team.yali.vc/access</a> and sign in with your Yali Microsoft account. Only Pranav, Sunil and Ajay can see this page.</p>
          <img style={shot} src={IMAGES.open} alt="The Portal access page with the Add a member form" />
        </section>

        <section className={s.card}>
          <h2 className={step}>2. Fill in the form</h2>
          <p className={s.meta}>Type the person&apos;s email. Add their name if you like. Then pick what they get: <b>LP report access</b>, <b>Data room access</b>, or both. A selected button turns crimson. At least one must be selected.</p>
          <img style={shot} src={IMAGES.fill} alt="The form filled in with LP report access selected" />
        </section>

        <section className={s.card}>
          <h2 className={step}>3. Press Add member</h2>
          <p className={s.meta}>They can sign in straight away, with the usual emailed code. If the email is already in the list, pressing Add member just updates that person, so nothing is duplicated.</p>
        </section>

        <section className={s.card}>
          <h2 className={step}>4. Check or change access later</h2>
          <p className={s.meta}>Everyone is in the Members list below the form. Type a name or an email in the search box, or use the filter buttons (Everyone, LP report access, Data room access, Neither). In each row, the LP report and Data room buttons show <b>On</b> (crimson) or <b>Off</b>. Press one to change it. It is only <i>staged</i>: the row turns pale yellow and a bar appears at the bottom saying how many changes are unsaved. Nothing is saved until you press <b>Save changes</b> and then <b>Confirm and save</b> on the summary. <b>Discard</b> throws the changes away, so an accidental tap does no harm.</p>
          <img style={shot} src={IMAGES.find} alt="Searching the members list and the On and Off buttons on a row" />
        </section>

        <section className={s.card}>
          <h2 className={step}>Good to know</h2>
          <p className={s.meta}>
            Switching someone off keeps their record, and you can switch them back on any time. Nobody is ever deleted from here.<br />
            Yali and Florintree email addresses always get in, whatever is shown on this page.<br />
            Using a name only fills in the name for new people. It does not change the name of someone already listed.
          </p>
        </section>
      </main>
    </div>
  );
}
