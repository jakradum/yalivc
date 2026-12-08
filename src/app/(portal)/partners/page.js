import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  getLPFundSettings,
  getLatestLPQuarterlyReport,
  getLPQuarterlyReportBySlug,
  getLPInvestments,
  getAvailableLPQuarters,
  getPortalUserByEmail,
} from '@/lib/lp-data';
import { getTeamMembers, getNewsByDateRange, getSocialUpdatesByDateRange } from '@/lib/sanity-queries';
import { hasPortalAccess } from '@/lib/portal-access';
import { isYaliStaff } from '@/lib/internal-user';
import { buildReportData, getQuarterStartDate, getQuarterEndDate } from '@/lib/quarterly-utils';
import { verifySession } from '@/lib/session';
import PortalLanding from './PortalLanding';
import PortalContent from './PortalContent';

export const revalidate = 0;
export const dynamic = 'force-dynamic';

export default async function PartnersPortal({ searchParams }) {
  const { report: reportSlug, section: initialSection } = await searchParams;

  // Get user access level from session — verify HMAC signature
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get('portal-session')?.value;
  const userEmail = cookieValue ? verifySession(cookieValue, 'portal') : null;
  // Cookie present but signature invalid → redirect to sign-in
  if (cookieValue && userEmail === null) redirect('/partners/sign-in');
  // LP portal access only (a data room permission does not open the portal); re-checked on every load
  if (!userEmail || !(await hasPortalAccess(userEmail))) redirect('/partners/sign-in');
  const hasInternalAccess = isYaliStaff(userEmail);

  // Fetch all raw data in parallel (including user info for GIFT City status)
  const [fundSettings, latestReport, investments, teamMembers, availableQuarters, portalUser] = await Promise.all([
    getLPFundSettings(),
    getLatestLPQuarterlyReport(hasInternalAccess),
    getLPInvestments(),
    getTeamMembers(),
    getAvailableLPQuarters(),
    getPortalUserByEmail(userEmail),
  ]);

  // Check if user is a GIFT City LP
  const isGiftCityLP = portalUser?.isGiftCityLP || false;

  // Filter available quarters based on user access
  // Internal users see both 'internal' and 'published' reports
  // External LPs only see 'published' reports
  const accessibleReports = (availableQuarters || []).filter(r =>
    hasInternalAccess ? true : r.visibility === 'published'
  );

  // Fetch selected report, or fall back to latest
  const selectedSlug = reportSlug || latestReport?.slug;
  let report = null;
  if (selectedSlug) {
    report = await getLPQuarterlyReportBySlug(selectedSlug);

    // Security check: if user doesn't have access to this report, fall back to latest accessible
    if (report && report.visibility === 'internal' && !hasInternalAccess) {
      report = await getLPQuarterlyReportBySlug(latestReport?.slug);
    }
  }

  // Get report period
  const quarter = report?.quarter || 'Q3';
  const fiscalYear = report?.fiscalYear || 'FY26';
  const isLatestReport = !reportSlug || selectedSlug === latestReport?.slug;

  // Fetch news and social updates for the quarter
  const quarterStartDate = getQuarterStartDate(quarter, fiscalYear);
  const quarterEndDate = getQuarterEndDate(quarter, fiscalYear);
  const [news, socialUpdates] = await Promise.all([
    quarterStartDate && quarterEndDate
      ? getNewsByDateRange(quarterStartDate, quarterEndDate)
      : Promise.resolve([]),
    quarterStartDate && quarterEndDate
      ? getSocialUpdatesByDateRange(quarterStartDate, quarterEndDate)
      : Promise.resolve([]),
  ]);

  // Use Report Builder - single source of truth for all quarter-gated data
  const reportData = buildReportData({
    quarter,
    fiscalYear,
    fundSettings,
    investments,
    news,
    socialUpdates,
  });

  // Use signatory from report if set, otherwise fallback to Gani
  const signatory = report?.signatory || teamMembers.find(t =>
    t.name?.toLowerCase().includes('gani') ||
    t.name?.toLowerCase().includes('ganapathy')
  ) || {
    name: "Ganapathy 'Gani' Subramaniam",
    role: "Founding Managing Partner",
    photo: "/images/gani.webp"
  };

  return (
    <PortalLanding>
      <PortalContent
        fundSettings={fundSettings}
        report={report}
        signatory={signatory}
        fundMetrics={reportData.fundMetrics}
        investments={reportData.portfolioCompanies}
        allReports={accessibleReports}
        isLatestReport={isLatestReport}
        initialSection={initialSection || 'cover-note'}
        quarterNews={reportData.quarterNews}
        quarterSocialUpdates={reportData.quarterSocialUpdates}
        isGiftCityLP={isGiftCityLP}
        userEmail={userEmail}
      />
    </PortalLanding>
  );
}
