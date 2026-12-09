import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  getDataroomFundContent,
  getLatestLPReportForDataRoom,
} from '@/lib/lp-data';
import { verifySession } from '@/lib/session';
import { hasDataroomAccess } from '@/lib/dataroom-access';
import DataroomTopbar from './DataroomTopbar';
import DrSidebar from './DrSidebar';
import DrTileDoc from './DrTileDoc';
import styles from './dataroom.module.css';
import Breadcrumb from './Breadcrumb';

export const dynamic = 'force-dynamic';

export default async function DataroomPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('dataroom-session')?.value;
  const email = session ? verifySession(session, 'dataroom') : null;
  // Invalid signature → re-authenticate
  if (session && email === null) redirect('/dataroom/sign-in');
  // No session → sign in
  if (!email) redirect('/dataroom/sign-in');
  // Authorise: data room access only (separate from LP portal access)
  if (!(await hasDataroomAccess(email))) redirect('/dataroom/sign-in');

  const [fundContent, latestLPReport] = await Promise.all([
    getDataroomFundContent(),
    getLatestLPReportForDataRoom(),
  ]);

  const recDocs = fundContent?.commonRecommendationDocuments || [];

  const fundICount = latestLPReport?.pdfUrl ? 2 : 0;
  const fundIICount = fundContent?.fundIIThesisPresentationUrl ? 1 : 0;
  const recDocsFiltered = recDocs.filter((d) => d.fileUrl);
  const othersCount = 1;

  return (
    <div className={styles.page}>
      <DataroomTopbar />
      <div className={styles.drLayout}>

        {/* ── Sidebar ── */}
        <DrSidebar
          activeCategory={null}
          fundContent={fundContent}
          latestLPReport={latestLPReport}
          recDocs={recDocs}
          email={email}
        />

        {/* ── Main content ── */}
        <main id="dr-main-scroll" className={styles.drMain}>
          <Breadcrumb />
          <h1 className={styles.drMobileTitle}>Yali Investors&rsquo; Data Room</h1>
          <div className={styles.tileGrid}>
            {fundContent?.fundIIThesisPresentationUrl && (
              <section id="fund-ii" className={`${styles.tile} ${styles.tileWide}`}>
                <div className={styles.tileHeader}>
                <div className={styles.tileMark}>1</div>
                <div className={styles.tileInfo}>
                  <h2 className={styles.tileTitle}>Fund II</h2>
                  <span className={styles.tileCount}>{fundContent.fundIIThesesOverviewUrl ? 3 : 2} documents</span>
                </div>
              </div>
              <p className={styles.tileOneLiner}>{fundContent.fundIIThesesOverviewUrl ? 'The Fund II presentation, on the web or as a PDF, and the investment theses overview.' : 'The Fund II presentation, on the web or as a PDF.'}</p>
                <div className={styles.tileDocs}>
                  <DrTileDoc href="/dataroom/fund-ii" label="View presentation" view />
                  <DrTileDoc href={fundContent.fundIIThesisPresentationUrl} label="Presentation (PDF)" download={`${fundContent.fundIIThesisPresentationUrl}?dl=Fund-II-Thesis-Presentation.pdf`} />
                  {fundContent.fundIIThesesOverviewUrl && (
                    <DrTileDoc href={fundContent.fundIIThesesOverviewUrl} label="Investment theses (PDF)" download={`${fundContent.fundIIThesesOverviewUrl}?dl=Yali-Investment-Theses-Overview.pdf`} />
                  )}
                </div>
              </section>
            )}

            <section id="fund-i" className={`${styles.tile} ${styles.tileWide}`}>
              <div className={styles.tileHeader}>
                <div className={styles.tileMark}>2</div>
                <div className={styles.tileInfo}>
                  <h2 className={styles.tileTitle}>Fund I</h2>
                  <span className={styles.tileCount}>{fundICount} document{fundICount !== 1 ? 's' : ''}</span>
                </div>
              </div>
              <p className={styles.tileOneLiner}>The latest quarterly report, on the web or as a PDF.</p>
              <div className={styles.tileDocs}>
                {latestLPReport?.pdfUrl && (
                  <DrTileDoc href="/dataroom/fund-i" label={`View Fund I quarterly report, ${latestLPReport.quarter} ${latestLPReport.fiscalYear}`} latest view />
                )}
                {latestLPReport?.pdfUrl && (
                  <DrTileDoc
                    href={latestLPReport.pdfUrl}
                    label={`Fund I quarterly report, ${latestLPReport.quarter} ${latestLPReport.fiscalYear} (PDF)`}
                    meta={latestLPReport.quarter && latestLPReport.fiscalYear ? `${latestLPReport.quarter} ${latestLPReport.fiscalYear}` : null}
                    download={`${latestLPReport.pdfUrl}?dl=${latestLPReport.title || 'LP-Report'}.pdf`}
                  />
                )}
              </div>
            </section>

            <section id="team" className={styles.tile}>
              <div className={styles.tileHeader}>
                <div className={styles.tileMark}>3</div>
                <div className={styles.tileInfo}>
                  <h2 className={styles.tileTitle}>Team</h2>
                  <span className={styles.tileCount}>Investment team</span>
                </div>
              </div>
              <p className={styles.tileOneLiner}>The investment team and advisory board.</p>
              <div className={styles.tileDocs}>
                <DrTileDoc href="/dataroom/team" label="Investment team" view />
              </div>
            </section>

            <section id="others" className={styles.tile}>
              <div className={styles.tileHeader}>
                <div className={styles.tileMark}>4</div>
                <div className={styles.tileInfo}>
                  <h2 className={styles.tileTitle}>Others</h2>
                  <span className={styles.tileCount}>{othersCount} document</span>
                </div>
              </div>
              <p className={styles.tileOneLiner}>Track record from before Yali.</p>
              <div className={styles.tileDocs}>
                <DrTileDoc href="/dataroom/track-record" label="Track record (prior to Yali)" view />
              </div>
            </section>

            {recDocsFiltered.length > 0 && (
              <section id="recommendations" className={`${styles.tile} ${styles.tileFull}`}>
                <div className={styles.tileHeader}>
                <div className={styles.tileMark}>5</div>
                <div className={styles.tileInfo}>
                  <h2 className={styles.tileTitle}>Recommendations</h2>
                  <span className={styles.tileCount}>{recDocsFiltered.length} document{recDocsFiltered.length !== 1 ? 's' : ''}</span>
                </div>
              </div>
              <p className={styles.tileOneLiner}>Investment recommendation notes.</p>
                <div className={`${styles.tileDocs} ${styles.tileDocsCols}`}>
                  {recDocsFiltered.map((doc, i) => (
                    <DrTileDoc key={doc.title || i} href={doc.fileUrl} label={doc.title} download={`${doc.fileUrl}?dl=${encodeURIComponent(doc.title || 'Document')}.pdf`} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

      </div>

    </div>
  );
}
