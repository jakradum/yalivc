import styles from './gift-ifsc.module.css';
import { getInvestorRelationsDocs } from '@/lib/sanity-queries';
import { ViewfinderIcon } from '../../../components/icons/small-icons/viewfinder-icon';
import { Gridsvg } from '../../../components/icons/background svgs/gridsvg';

// The GIFT IFSC disclosures page that IFSCA requires of every Fund Management Entity
// (circular IFSCA-SOF/2/2026, 26 Aug 2026). Content comes from Compliance (Ajay Soni).
// The circular asks for a visible "last updated" date: change LAST_UPDATED whenever the
// content changes, and refresh the complaint table every quarter.

export const revalidate = 300;

const LAST_UPDATED = '1 December 2026';

const ADDRESS =
  'Unit No. B-129, Ground Floor, Nila Spaces, Plot No. T1–T4, Road 1A, Block 11, Zone 1, SEZ-PA, GIFT City, Gandhinagar, Gujarat, India 382355';

export const metadata = {
  title: 'IFSC Regulatory Disclosures | Yali Partners LLP (IFSC Branch)',
  description:
    'Regulatory disclosures for Yali Partners LLP (IFSC Branch), a Registered Fund Management Entity (Non-Retail) with IFSCA, Registration No. IFSCA/FME/II/2024-25/123.',
  alternates: { canonical: 'https://yali.vc/investor-relations/gift-ifsc/' },
  robots: { index: true, follow: true },
};

const PROVIDERS = [
  {
    role: 'Trustee',
    name: 'Amicorp Trustees (India) Private Limited (GIFT City)',
    address: '1630, 16th Floor, Hiranandani Signature Building, GIFT SEZ, GIFT City, Gandhinagar, Gujarat 382355',
    email: 'n.sachwani@amicorp.com',
  },
  {
    role: 'Custodian',
    name: 'Orbis Financial Corporation Ltd',
    address: 'Vaibhav Chambers, 7th Floor, Bandra Kurla Complex, Bandra East, Mumbai 400051',
    email: 'hemant.udawant@orbisfinancial.in',
  },
  {
    role: 'Fund Administrator',
    name: 'Avegapro Fund Services LLP',
    address: '#118, 1, 80 Feet Rd, 8th Cross, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560008',
    email: 'satish@avegapro.com',
  },
  {
    role: 'Statutory Auditor',
    name: 'S.R. Batliboi & Associates LLP',
    address: '12th Floor, UB City, Canberra Block No. 24, Vittal Mallya Road, Bengaluru 560001',
    email: 'mohna.chopra@srb.in',
  },
];

const PERSONNEL = [
  { name: 'V Shantanu Murti', role: 'Principal Officer', email: 'principalofficer@yali.vc', phone: '+91 98404 10082' },
  { name: 'Ajay Soni', role: 'Compliance Officer', email: 'ajay@yali.vc', phone: '+91 84520 83566' },
];

const COMPLAINTS = [
  { year: '2025-26', carried: 0, received: 0, resolved: 0, pending: 0 },
  { year: '2024-25', carried: 0, received: 0, resolved: 0, pending: 0 },
];

function Rows({ rows }) {
  return (
    <dl className={styles.rows}>
      {rows.map(([label, value]) => (
        <div key={label} className={styles.row}>
          <dt className={styles.rowLabel}>{label}</dt>
          <dd className={styles.rowValue}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Heading({ children, as: Tag = 'h2', light = false }) {
  return (
    <div className={`${styles.heading} ${light ? styles.headingLight : ''}`}>
      <div className={styles.headingFrame}>
        <ViewfinderIcon />
        <Tag>{children}</Tag>
        <ViewfinderIcon />
      </div>
    </div>
  );
}

// Every block sits in a closed frame: the body is a column with side rules that run from
// the heading rule down to the next section's rule. `bleed` lets a block (the provider
// grid) use the page frame instead. `foot` is a row pinned to the bottom of the column
// (the policy link), so its top rule meets both side rules and the section rule closes it.
function Section({ n, id, title, bleed = false, foot = null, children }) {
  return (
    <section id={id} className={styles.section}>
      <Heading>
        {n}. {title}
      </Heading>
      {bleed ? (
        <div className={styles.sectionBleed}>{children}</div>
      ) : (
        <div className={styles.column}>
          <div className={styles.sectionBody}>{children}</div>
          {foot}
        </div>
      )}
    </section>
  );
}

const mail = (e) => <a href={`mailto:${e}`}>{e}</a>;
const tel = (p) => <a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>;

export default async function GiftIfsc() {
  const ir = await getInvestorRelationsDocs().catch(() => null);
  const policy = ir?.documents?.find((d) => d.fileUrl && /complaint handling/i.test(d.title));

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true">
          <Gridsvg />
        </div>
        <div className={styles.heroInner}>
          <Heading as="h1" light>
            IFSC Regulatory Disclosures
          </Heading>
          <p className={styles.heroEntity}>Yali Partners LLP (IFSC Branch)</p>
          <dl className={styles.stats}>
            <div>
              <dd>IFSCA/FME/II/2024-25/123</dd>
              <dt>IFSCA registration No.</dt>
            </div>
            <div>
              <dd>Non-Retail</dd>
              <dt>Registered FME category</dt>
            </div>
            <div>
              <dd>2 July 2024</dd>
              <dt>Date of registration</dt>
            </div>
            <div>
              <dd>{LAST_UPDATED}</dd>
              <dt>Last updated</dt>
            </div>
          </dl>
        </div>
      </section>

      <main className={styles.content}>

          <Section n="1" id="about" title="About the FME">
            <p className={styles.body}>
              Yali Partners LLP (IFSC Branch) (the &ldquo;FME&rdquo;) is registered with the International Financial
              Services Centres Authority (&ldquo;IFSCA&rdquo;) as a Registered Fund Management Entity (Non-Retail) under
              the applicable IFSCA (Fund Management) Regulations.
            </p>
            <Rows
              rows={[
                ['Name of FME (as registered with IFSCA)', 'Yali Partners LLP (IFSC Branch)'],
                ['IFSCA Registration No.', <span key="r" className={styles.mono}>IFSCA/FME/II/2024-25/123</span>],
                ['Category of FME', 'Registered Fund Management Entity (Non-Retail)'],
                ['Date of registration', '2 July 2024'],
                ['Place of registration', 'Gandhinagar, Gujarat, India'],
                [
                  'Regulatory framework',
                  'International Financial Services Centres Authority Act, 2019 and the applicable IFSCA (Fund Management) Regulations, as amended from time to time',
                ],
              ]}
            />
          </Section>

          <Section n="2" id="office" title="Registered office and contact">
            <Rows
              rows={[
                ['Registered office', ADDRESS],
                ['Correspondence address', ADDRESS],
                ['Telephone', tel('+91 84520 83566')],
                ['Email', mail('principalofficer@yali.vc')],
              ]}
            />
          </Section>

          <Section n="3" id="schemes" title="Schemes managed from IFSC">
            <Rows
              rows={[
                ['Name of scheme', 'Yali Deeptech I'],
                ['Scheme registration No.', <span key="s" className={styles.mono}>IFSC/AIF2/2024-25/0149</span>],
                ['Scheme category', 'Category II'],
                ['FME / Investment Manager', 'Yali Partners LLP'],
                ['Registered office', ADDRESS],
              ]}
            />
          </Section>

          <Section n="4" id="providers" title="Service providers" bleed>
            <div className={styles.providers}>
              {PROVIDERS.map((p) => (
                <div key={p.role} className={styles.provider}>
                  <p className={styles.providerRole}>{p.role}</p>
                  <p className={styles.providerName}>{p.name}</p>
                  <p className={styles.providerAddress}>{p.address}</p>
                  <p className={styles.providerEmail}>{mail(p.email)}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section n="5" id="personnel" title="Key managerial personnel">
            <p className={styles.body}>The persons responsible for the FME&apos;s IFSC operations:</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Designation</th>
                    <th>Email</th>
                    <th>Telephone</th>
                  </tr>
                </thead>
                <tbody>
                  {PERSONNEL.map((p) => (
                    <tr key={p.name}>
                      <td>{p.name}</td>
                      <td>{p.role}</td>
                      <td>{mail(p.email)}</td>
                      <td>{tel(p.phone)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section
            n="6"
            id="grievance"
            title="Investor grievance redressal"
            foot={
              policy && (
                <a href={policy.fileUrl} target="_blank" rel="noopener noreferrer" className={styles.docLink}>
                  <span className={styles.docLinkTitle}>Complaint Handling and Grievance Redressal Policy</span>
                  <span className={styles.docType}>Open PDF</span>
                </a>
              )
            }
          >
            <p className={styles.body}>
              In case of any investor grievance pertaining to Yali Deeptech I (GIFT City Fund), please write to:
            </p>
            <address className={styles.address}>
              Investor Grievance, CRO &amp; CRAO
              <br />
              Yali Partners LLP, {ADDRESS}
              <br />
              Email: {mail('compliance@yali.vc')}
            </address>
          </Section>

          <Section n="7" id="complaints" title="Status of investor complaints">
            <p className={styles.body}>Trend of annual disposal of complaints. Updated every quarter.</p>
            <div className={styles.tableWrap}>
              <table className={`${styles.table} ${styles.numeric}`}>
                <thead>
                  <tr>
                    <th>Financial year</th>
                    <th>Carried forward from previous year</th>
                    <th>Received</th>
                    <th>Resolved</th>
                    <th>Pending</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLAINTS.map((c) => (
                    <tr key={c.year}>
                      <td>{c.year}</td>
                      <td>{c.carried}</td>
                      <td>{c.received}</td>
                      <td>{c.resolved}</td>
                      <td>{c.pending}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section n="8" id="actions" title="Regulatory and enforcement actions">
            <p className={styles.body}>
              As of {LAST_UPDATED}, no material regulatory or enforcement action has been taken against Yali Partners
              LLP (IFSC Branch) or its Key Managerial Personnel in relation to its IFSC operations since its
              registration with IFSCA on 2 July 2024.
            </p>
          </Section>

          <Section n="9" id="disclaimer" title="Disclaimer">
            <p className={styles.body}>
              Registration of Yali Partners LLP (IFSC Branch) with the International Financial Services Centres
              Authority (IFSCA) does not imply approval or endorsement by IFSCA of Yali Partners LLP (IFSC Branch), any
              scheme or fund managed by it, or the financial soundness or performance of Yali Partners LLP (IFSC
              Branch) or any such scheme or fund.
            </p>
          </Section>

          <Section n="10" id="updates" title="Updates">
            <p className={styles.body}>Last updated on {LAST_UPDATED}.</p>
          </Section>

          <Section
            n="A"
            id="annexure"
            title="Annexure: Certificate of Registration"
            foot={
              <a
                href="/documents/yali-partners-ifsc-certificate-of-registration.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.docLink}
              >
                <span className={styles.docLinkTitle}>Certificate of Registration, 2 July 2024</span>
                <span className={styles.docType}>Open PDF</span>
              </a>
            }
          >
            <p className={styles.body}>
              Certificate of Registration issued by the International Financial Services Centres Authority to Yali
              Partners LLP (IFSC Branch), bearing Registration No. IFSCA/FME/II/2024-25/123.
            </p>
          </Section>
      </main>
    </div>
  );
}
