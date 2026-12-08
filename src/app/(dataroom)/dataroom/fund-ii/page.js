import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  getDataroomFundContent,
  getLatestLPReportForDataRoom,
} from '@/lib/lp-data';
import { verifySession } from '@/lib/session';
import { hasDataroomAccess } from '@/lib/dataroom-access';
import { loadDeckData } from '@/decks/data/loadDeckData';
import { resolveDeckSlides } from '@/decks/builder/resolve';
import DataroomTopbar from '../DataroomTopbar';
import DrSidebar from '../DrSidebar';
import Breadcrumb from '../Breadcrumb';
import dr from '../dataroom.module.css';
import fixture from '@/decks/data/fixtures/fund-ii.json';
import FundIIView from './FundIIView';
import { getRecentAdditions } from '../getRecentAdditions';
import DeckDownload from './DeckDownload';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Fund II Presentation | Yali Capital Data Room', robots: { index: false, follow: false } };

// The Fund II deck as a web page. Same content as the PDF deck (the deck's published slide
// list, built from the same Supabase data), laid out as a responsive page, not slides.
export default async function FundIIPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('dataroom-session')?.value;
  const email = session ? verifySession(session, 'dataroom') : null;
  if (!email) redirect('/dataroom/sign-in');
  if (!(await hasDataroomAccess(email))) redirect('/dataroom/sign-in');

  const [fundContent, latestLPReport, data] = await Promise.all([
    getDataroomFundContent(),
    getLatestLPReportForDataRoom(),
    loadDeckData('fund-ii', { dataSource: 'sanity' }),
  ]);
  const recent = await getRecentAdditions();
  const slides = await resolveDeckSlides('fund-ii', data, 'published');
  const byId = Object.fromEntries(slides.map((s) => [s.id, s.props]));
  const recDocs = fundContent?.commonRecommendationDocuments || [];
  const pdfUrl = fundContent?.fundIIThesisPresentationUrl || null;

  return (
    <div className={dr.page}>
      <DataroomTopbar />
      <div className={dr.drLayout}>
        <DrSidebar activeCategory="fund-ii" fundContent={fundContent} latestLPReport={latestLPReport} recDocs={recDocs} email={email} />
        <div className={dr.drInnerMain}>
          <Breadcrumb trail={[['Fund II', '/dataroom#fund-ii'], ['Presentation']]} />
          <FundIIView s={byId} all={data.appendixPortfolio?.companies} recent={recent} extra={{ funnel: fixture.fundIFunnel, snapshot: fixture.fundIPostExits, exits: fixture.fundIExits }} download={pdfUrl ? <DeckDownload href={`${pdfUrl}?dl=Yali-Capital-Fund-II-Presentation.pdf`} /> : null} />
        </div>
      </div>
    </div>
  );
}
