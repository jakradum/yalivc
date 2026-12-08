import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  getDataroomFundContent,
  getLatestLPReportForDataRoom,
  getLPFundSettings,
  getLatestLPQuarterlyReport,
  getLPQuarterlyReportBySlugAdmin,
  getLPInvestmentsForPdf,
} from '@/lib/lp-data';
import { getNewsForQuarter, getSocialUpdatesByDateRange } from '@/lib/sanity-queries';
import { buildReportData } from '@/lib/quarterly-utils';
import { verifySession } from '@/lib/session';
import { hasDataroomAccess } from '@/lib/dataroom-access';
import DataroomTopbar from '../DataroomTopbar';
import DrSidebar from '../DrSidebar';
import Breadcrumb from '../Breadcrumb';
import dr from '../dataroom.module.css';
import FundIView from './FundIView';
import { getRecentAdditions } from '../getRecentAdditions';
import DeckDownload from './DeckDownload';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Fund I Quarterly Report | Yali Capital Data Room', robots: { index: false, follow: false } };

// The latest quarterly report as a web page. Built from the same data and rules as the PDF
// (src/lib/pdfRequestHandler.js: snapshot when one exists, else live compute), and it shows
// only what the PDF shows.
export default async function FundIPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('dataroom-session')?.value;
  const email = session ? verifySession(session, 'dataroom') : null;
  if (!email) redirect('/dataroom/sign-in');
  if (!(await hasDataroomAccess(email))) redirect('/dataroom/sign-in');

  const [fundContent, latestLPReport, fundSettings, latest] = await Promise.all([
    getDataroomFundContent(),
    getLatestLPReportForDataRoom(),
    getLPFundSettings(),
    getLatestLPQuarterlyReport(false),
  ]);
  const recDocs = fundContent?.commonRecommendationDocuments || [];
  const report = latest?.slug ? await getLPQuarterlyReportBySlugAdmin(latest.slug) : null;

  let view = null;
  if (report) {
    const { quarter, fiscalYear } = report;
    let fundMetrics, portfolioCompanies, quarterStartDate, quarterEndDate;
    if (report.snapshotData) {
      const snap = JSON.parse(report.snapshotData);
      fundMetrics = snap.fundMetrics;
      portfolioCompanies = snap.portfolioCompanies;
      const dates = buildReportData({ quarter, fiscalYear, fundSettings, investments: [], news: [], socialUpdates: [] });
      quarterStartDate = dates.quarterStartDate;
      quarterEndDate = dates.quarterEndDate;
    } else {
      const investments = await getLPInvestmentsForPdf();
      const rd = buildReportData({ quarter, fiscalYear, fundSettings, investments, news: [], socialUpdates: [] });
      fundMetrics = rd.fundMetrics;
      portfolioCompanies = rd.portfolioCompanies;
      quarterStartDate = rd.quarterStartDate;
      quarterEndDate = rd.quarterEndDate;
    }
    let news = [];
    try { news = (await getNewsForQuarter(quarter, fiscalYear)) || []; } catch { news = []; }
    let social = [];
    if (quarterStartDate && quarterEndDate) {
      try { social = (await getSocialUpdatesByDateRange(quarterStartDate, quarterEndDate)) || []; } catch { social = []; }
    }
    view = { report, fundSettings, fundMetrics, portfolioCompanies, news, social };
  }

  const recent = await getRecentAdditions();
  const pdfUrl = latestLPReport?.pdfUrl || null;
  const label = latestLPReport ? `${latestLPReport.quarter} ${latestLPReport.fiscalYear}` : '';

  return (
    <div className={dr.page}>
      <DataroomTopbar />
      <div className={dr.drLayout}>
        <DrSidebar activeCategory="fund-i" fundContent={fundContent} latestLPReport={latestLPReport} recDocs={recDocs} email={email} />
        <div className={dr.drInnerMain}>
          <Breadcrumb trail={[['Fund I', '/dataroom#fund-i'], [`Fund I quarterly report ${label}`]]} />
          {view ? (
            <FundIView
              {...view}
              recent={recent}
              download={pdfUrl ? <DeckDownload href={`${pdfUrl}?dl=${encodeURIComponent(`Yali-Capital-Quarterly-Report-${label.replace(' ', '-')}`)}.pdf`} /> : null}
            />
          ) : (
            <p>The latest quarterly report is not available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
