import ExitedTag from '../../../components/exited-tag';
import styles from './fund-ii.module.css';
import RecentAdditions from '../RecentAdditions';

// Native, responsive version of the Fund II deck. `s` is the deck's published slides keyed by
// slide id (props only), so the numbers and copy are the same ones the PDF deck is built from.

const lines = (t) => String(t ?? '').split('\n');
const oneLine = (t) => lines(t).join(' ');
// "Our Process · Inbound Dealflow" -> "Inbound Dealflow"
const afterDot = (t, fallback) => (t && t.includes('·') ? t.split('·').slice(1).join('·').trim() : fallback);
const statRow = (stats, label) => stats.rows.find((r) => r.label === label)?.value ?? '—';
const rupee = (n) => `₹${Number(n).toLocaleString('en-IN')} Cr`;

function Section({ id, title, children }) {
  return (
    <section id={id} className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function Group({ title, children }) {
  return (
    <div className={styles.group}>
      {title && <h3 className={styles.groupTitle}>{title}</h3>}
      {children}
    </div>
  );
}

function Tile({ mark, title, sub, children }) {
  return (
    <div className={styles.tile}>
      {(mark || title) && (
        <div className={styles.tileHeader}>
          {mark}
          <div className={styles.tileInfo}>
            <h4 className={styles.tileTitle}>{title}</h4>
            {sub && <span className={styles.tileSub}>{sub}</span>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

function Logo({ url, name, size = 'md' }) {
  return (
    <span className={`${styles.logoBox} ${size === 'lg' ? styles.logoBoxLg : ''}`}>
      {url ? <img src={url} alt={name} className={styles.logoImg} loading="lazy" /> : <span className={styles.logoInitial}>{name?.charAt(0)}</span>}
    </span>
  );
}

// ── Team ───────────────────────────────────────────────────────────────────
function Team({ s }) {
  const overview = s['team-overview']?.people || [];
  const byPhoto = Object.fromEntries(overview.map((p) => [p.photoUrl, p]));
  const groups = [
    ['General Partners and Advisor', s['gps-advisor']?.people],
    ['Investments team', s['investments-team']?.people],
    ['Operations team', s['operations-team']?.people],
  ].filter(([, people]) => people?.length);
  return (
    <Section id="team" title="The Yali team">
      {groups.map(([title, people]) => (
        <Group key={title} title={title}>
          <div className={styles.grid3}>
            {people.map((p) => {
              const full = byPhoto[p.photoUrl];
              return (
                <div key={p.name} className={styles.person}>
                  {p.photoUrl && <img src={p.photoUrl} alt={full?.name || p.name} className={styles.personPhoto} loading="lazy" />}
                  <div className={styles.personBody}>
                    <h4 className={styles.personName}>{full?.name || p.name}</h4>
                    {full?.experienceBadge && <span className={styles.badge}>{full.experienceBadge}</span>}
                    {p.employers?.length > 0 && (
                      <ul className={styles.employers}>
                        {p.employers.map((e) => <li key={e}>{e}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Group>
      ))}
    </Section>
  );
}

// ── Thesis ─────────────────────────────────────────────────────────────────
function Thesis({ s }) {
  const t = s['investment-areas'];
  if (!t) return null;
  return (
    <Section id="thesis" title="Our thesis">
      <Group title="Core investment areas">
        <div className={styles.grid3}>
          {t.core?.map((c) => (
            <div key={c.label} className={styles.areaTile}>{c.label}</div>
          ))}
        </div>
      </Group>
      {t.adjacent?.length > 0 && (
        <Group title="Adjacent areas">
          <div className={styles.chips}>
            {t.adjacent.map((c) => <span key={c.label} className={styles.chip}>{c.label}</span>)}
          </div>
        </Group>
      )}
    </Section>
  );
}

// ── Process ────────────────────────────────────────────────────────────────
const exitLabel = (e) => (typeof e === 'string' ? e : e.label);
function Process({ s }) {
  const d = s['inbound-dealflow'];
  const p = s['portfolio-support'];
  if (!d && !p) return null;
  return (
    <Section id="process" title="Our process">
      {d && (
        <Group title={afterDot(d.heading, 'Inbound dealflow')}>
          <ol className={styles.steps}>
            {d.stages.map((st, i) => (
              <li key={i} className={`${styles.step} ${st.isFinal ? styles.stepFinal : ''}`}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <h4 className={styles.stepName}>{oneLine(st.name)}</h4>
                  <p className={styles.stepDesc}>{st.description}</p>
                  {st.note && <p className={styles.stepNote}>{st.note}</p>}
                  {st.exits?.length > 0 && (
                    <p className={styles.stepExits}>
                      Exits: {st.exits.map((e) => (typeof e === 'string' ? e : `${e.label} (${e.note})`)).join(', ')}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Group>
      )}
      {p && (
        <Group title={afterDot(p.heading, 'Portfolio support')}>
          <div className={styles.grid4}>
            {p.cadences.map((c) => (
              <div key={c.frequency} className={styles.stat}>
                <span className={styles.statValue}>{c.frequency}</span>
                <span className={styles.statLabel}>{c.description}</span>
              </div>
            ))}
          </div>
          {p.note && <p className={styles.note}>{p.note}</p>}
        </Group>
      )}
    </Section>
  );
}

// ── Fund I ─────────────────────────────────────────────────────────────────
function FundI({ s, recent, extra }) {
  const dealflow = s['fund-i-dealflow'];
  const stats = s['fund-i-stats'];
  const sectors = s['fund-i-sectors'];
  const portfolio = s['fund-i-portfolio'];
  const lps = s['limited-partners'];
  const exitedNames = [...(s['appendix-portfolio']?.companies || []), ...(s['appendix-portfolio-2']?.companies || [])]
    .filter((c) => c.investmentStatus === 'exited').map((c) => c.name.toLowerCase());
  const isExited = (n) => exitedNames.some((e) => n.toLowerCase().startsWith(e) || e.startsWith(n.toLowerCase()));
  const cxo = s['tech-cxo-map'];
  const near = s['fund-i-near-term'];
  return (
    <Section id="fund-i" title="Fund I">
      {dealflow && (
        <Group title="Dealflow, from inbound pitch to portfolio">
          <div className={styles.grid3}>
            {dealflow.stats.map((x) => (
              <div key={x.label} className={styles.stat}>
                <span className={styles.statValue}>{x.value}</span>
                <span className={styles.statLabel}>{x.label}</span>
              </div>
            ))}
          </div>
          {extra?.funnel && (
            <ul className={styles.bars}>
              {[['Inbound', extra.funnel.inbound], ['Evaluated', extra.funnel.evaluated], ['Not pursued', extra.funnel.notPursued], ['Watch / park', extra.funnel.watchPark], ['Diligence', extra.funnel.diligence], ['Pass', extra.funnel.pass], ['Portfolio', extra.funnel.portfolio]].map(([l, n]) => (
                <li key={l} className={styles.bar} style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                  <span className={styles.barLabel}>{l}</span>
                  <span className={styles.barValue} style={{ textAlign: 'left' }}>{n}</span>
                </li>
              ))}
            </ul>
          )}
        </Group>
      )}
      {stats && extra?.snapshot && (
        <Group title={`${afterDot(stats.heading, 'Fund snapshot')} (${stats.unit})`}>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableHead}`}>
              <thead>
                <tr><th></th><th className={styles.num}>As of Sep &apos;26</th><th className={styles.num}>Current (post exits)</th></tr>
              </thead>
              <tbody>
                {[
                  ['First close date', ...Array(2).fill(statRow(stats, 'First close date'))],
                  ['Final close date', ...Array(2).fill(statRow(stats, 'Final close date'))],
                  ['Fund size at final close', ...Array(2).fill(extra.snapshot.fundSizeAtFinalClose)],
                  ['Amount drawn down', ...Array(2).fill(statRow(stats, 'Amount drawn down'))],
                  ['Total invested in portfolio', ...Array(2).fill(statRow(stats, 'Total invested in portfolio'))],
                  ['Fair Market Value of portfolio investments', extra.snapshot.asOf.fmv, extra.snapshot.postExits.fmv],
                  ['Realised proceeds from exits', extra.snapshot.asOf.realised, extra.snapshot.postExits.realised],
                  ['Number of portfolio companies: active', extra.snapshot.asOf.active, extra.snapshot.postExits.active],
                  ['Number of portfolio companies: fully exited', extra.snapshot.asOf.exited, extra.snapshot.postExits.exited],
                  ['Amount returned (incl. passive income)', extra.snapshot.asOf.returned, extra.snapshot.postExits.returned],
                  ['MOIC', extra.snapshot.asOf.moic, extra.snapshot.postExits.moic],
                  ['TVPI', extra.snapshot.asOf.tvpi, extra.snapshot.postExits.tvpi],
                  ['DPI', extra.snapshot.asOf.dpi, extra.snapshot.postExits.dpi],
                  ['RVPI', extra.snapshot.asOf.rvpi, extra.snapshot.postExits.rvpi],
                ].map(([l, a, b]) => (
                  <tr key={l}><td>{l}</td><td className={styles.num}>{a}</td><td className={styles.num}>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Group>
      )}
      {extra?.exits && (
        <Group title="Realised exits (amount in ₹ crores)">
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableHead}`}>
              <thead>
                <tr><th>Company</th><th className={styles.num}>Invested</th><th className={styles.num}>Exit value</th><th className={styles.num}>MOIC</th></tr>
              </thead>
              <tbody>
                {extra.exits.items.map((x) => (
                  <tr key={x.company}>
                    <td>{x.company}<br /><span className={styles.statLabel}>{x.note}</span></td>
                    <td className={styles.num}>{x.invested}</td><td className={styles.num}>{x.exitValue}</td><td className={styles.num}>{x.moic}</td>
                  </tr>
                ))}
                <tr>
                  <td><strong>Total</strong></td>
                  <td className={styles.num}><strong>{extra.exits.total.invested}</strong></td>
                  <td className={styles.num}><strong>{extra.exits.total.exitValue}</strong></td>
                  <td className={styles.num}><strong>{extra.exits.total.moic}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Group>
      )}
      {sectors && (
        <Group title={sectors.heading}>
          <ul className={styles.bars}>
            {sectors.slices.map((x) => (
              <li key={x.label} className={styles.bar}>
                <span className={styles.barLabel}>{x.label}</span>
                <span className={styles.barTrack}>
                  <span className={styles.barFill} style={{ width: `${x.percent}%`, background: x.color }} />
                </span>
                <span className={styles.barValue}>{x.percent}% · {rupee(x.amount)}</span>
              </li>
            ))}
          </ul>
        </Group>
      )}
      {portfolio && (
        <Group title={`Portfolio (${portfolio.asOf})`}>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableHead}`}>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Sector</th>
                  <th>First investment</th>
                  <th className={styles.num}>Invested</th>
                  <th className={styles.num}>FMV</th>
                  <th className={styles.num}>MOIC</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.rows.map((r) => (
                  <tr key={r.name}>
                    <td><span className={styles.company}><Logo url={r.logoUrl} name={r.name} />{r.name} <ExitedTag exited={isExited(r.name)} size="sm" /></span></td>
                    <td>{r.sector}</td>
                    <td>{r.firstInvestment}</td>
                    <td className={styles.num}>{r.invested}</td>
                    <td className={styles.num}>{r.fmv}</td>
                    <td className={styles.num}>{r.moic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Group>
      )}
      <RecentAdditions companies={recent} />
      {lps && (
        <Group title={`${lps.heading[0].toUpperCase()}${lps.heading.slice(1)}`}>
          <div className={styles.logoGrid}>
            {lps.logos.map((l) => <Logo key={l.name} url={l.logoUrl} name={l.name} size="lg" />)}
          </div>
          {lps.note && <p className={styles.note}>{lps.note}</p>}
        </Group>
      )}
      {cxo && (
        <Group title={afterDot(cxo.heading, 'LP network')}>
          <div className={styles.chips}>
            {cxo.countries.map((c) => <span key={c.code} className={styles.chip}>{c.name}</span>)}
          </div>
          {cxo.footnote && <p className={styles.note}>{cxo.footnote}</p>}
        </Group>
      )}
      {near && (
        <Group title={afterDot(near.heading, 'Near-term deployment')}>
          <div className={styles.grid2}>
            {near.items.map((i) => (
              <div key={i.label} className={styles.stat}>
                <span className={styles.statValue}>{rupee(i.amount)}</span>
                <span className={styles.statTitle}>{i.label}</span>
                <span className={styles.statLabel}>{i.description}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>{near.totalLabel || 'Combined'}: {rupee(near.items.reduce((a, i) => a + (Number(i.amount) || 0), 0))}</p>
        </Group>
      )}
    </Section>
  );
}

// ── Fund II ────────────────────────────────────────────────────────────────
function FlowBox({ tone, title, sub }) {
  return (
    <div className={`${styles.flowBox} ${tone === 'gift' ? styles.flowGift : tone === 'domestic' ? styles.flowDomestic : styles.flowPlain}`}>
      <span className={styles.flowTitle}>{title}</span>
      <span className={styles.flowSub}>{sub}</span>
    </div>
  );
}

function FundII({ s }) {
  const gov = s['proposed-structure'];
  const terms = s['fund-ii-key-terms'];
  const dep = s['fund-ii-deployment'];
  if (!gov && !terms && !dep) return null;
  return (
    <Section id="fund-ii" title="Fund II: structure and terms">
      {terms && (
        <Group title="Key terms">
          <div className={styles.grid3}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Target fund size</span>
              <span className={styles.statValue}>{terms.fundSizeLabel}</span>
              {terms.greenshoeLabel && <span className={styles.tag}>{terms.greenshoeLabel}</span>}
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Term</span>
              <span className={styles.statValue}>{terms.fundTerm}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Commitment period</span>
              <span className={styles.statValue}>{terms.investmentPeriodYears} years</span>
            </div>
          </div>
        </Group>
      )}
      {dep && (
        <Group title={afterDot(dep.heading, 'Deployment strategy')}>
          <ul className={styles.bars}>
            {dep.allocation.map((a) => (
              <li key={a.stage} className={styles.bar}>
                <span className={styles.barLabel}>{a.stage}</span>
                <span className={styles.barTrack}>
                  <span className={styles.barFill} style={{ width: `${a.percent}%`, background: '#830d35' }} />
                </span>
                <span className={styles.barValue}>{a.percent}% · {a.note}</span>
              </li>
            ))}
          </ul>
        </Group>
      )}
      {gov && (
        <Group title={gov.title || 'Proposed structure for Fund II'}>
          <div className={styles.flow}>
            <div className={styles.flowCol}>
              <span className={styles.flowZone}>GIFT City · IFSC</span>
              <FlowBox tone="gift" title="Overseas LPs" sub="NRIs · FPIs · foreign institutions" />
              <span className={styles.flowArrow} aria-hidden="true" />
              <FlowBox tone="gift" title="GIFT City feeder fund" sub="IFSCA registered · USD denominated" />
            </div>
            <div className={styles.flowMid}>
              <span className={styles.flowLabel}>LP in AIF</span>
              <span className={styles.flowLine} aria-hidden="true" />
            </div>
            <div className={styles.flowCol}>
              <span className={styles.flowZone}>India domestic</span>
              <FlowBox tone="domestic" title="Domestic LPs" sub="HNIs · family offices · institutions" />
              <span className={styles.flowArrow} aria-hidden="true" />
              <FlowBox tone="domestic" title="AIF Fund II" sub="Domestic LP + GIFT feeder as LP" />
              <span className={styles.flowArrow} aria-hidden="true" />
              <FlowBox title="Portfolio" sub="As approved in the PPM" />
              <span className={styles.flowLabel}>Deploys</span>
            </div>
          </div>
          <p className={styles.note}>Boxes in yellow sit in GIFT City or overseas; grey boxes are domestic. Dashed zones are regulatory boundaries.</p>
        </Group>
      )}
    </Section>
  );
}

// ── Media ──────────────────────────────────────────────────────────────────
function Media({ s }) {
  const m = s['media-recognition'];
  if (!m) return null;
  return (
    <Section id="media" title="Media and recognition">
      <ul className={styles.press}>
        {m.items.map((i) => (
          <li key={i.href}>
            <a href={i.href} target="_blank" rel="noopener noreferrer" className={styles.pressRow}>
              <span className={styles.pressPub}>{i.publication}{i.isVideo ? ' · Video' : ''}</span>
              <span className={styles.pressHead}>{i.headline}</span>
              <span className={styles.pressDate}>{i.date}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// ── Portfolio detail ───────────────────────────────────────────────────────
function PortfolioDetail({ s, all }) {
  const companies = all?.length ? all : [...(s['appendix-portfolio']?.companies || []), ...(s['appendix-portfolio-2']?.companies || [])];
  if (!companies.length) return null;
  return (
    <Section id="portfolio" title="Fund I portfolio: company detail">
      <div className={styles.grid2}>
        {companies.map((c) => (
          <Tile key={c.name} mark={<Logo url={c.logoUrl} name={c.name} size="lg" />} title={<>{c.name} <ExitedTag exited={c.investmentStatus === 'exited'} size="sm" tone="inherit" /></>} sub={c.sector}>
            {c.description && <p className={styles.tileText}>{c.description}</p>}
            <dl className={styles.metrics}>
              {c.metrics.map((m) => (
                <div key={m.label} className={styles.metric}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </Tile>
        ))}
      </div>
    </Section>
  );
}

function Contact({ s }) {
  const c = s['closing'];
  if (!c) return null;
  return (
    <Section id="contact" title="Contact">
      <p className={styles.tileText}>
        {c.contacts.map((e, i) => (
          <span key={e}>{i > 0 && ' · '}<a href={`mailto:${e}`} className={styles.mail}>{e}</a></span>
        ))}
        {c.website && <> · {c.website}</>}
      </p>
    </Section>
  );
}

const NAV = [
  ['team', 'Team'],
  ['thesis', 'Thesis'],
  ['process', 'Process'],
  ['fund-i', 'Fund I'],
  ['fund-ii', 'Fund II'],
  ['media', 'Media'],
  ['portfolio', 'Portfolio'],
];

export default function FundIIView({ s, download, recent, extra, all }) {
  const cover = s['cover'];
  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>{cover ? `${cover.title} ${cover.numeral}` : 'Yali Capital Fund II'}</h1>
          <p className={styles.heroSub}>{cover?.subtitle || 'A deep tech fund'} · Investor presentation</p>
        </div>
        {download}
      </header>
      <nav className={styles.nav} aria-label="Sections">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={styles.navLink}>{label}</a>)}
      </nav>
      <Team s={s} />
      <Thesis s={s} />
      <Process s={s} />
      <FundI s={s} recent={recent} extra={extra} />
      <FundII s={s} />
      <Media s={s} />
      <PortfolioDetail s={s} all={all} />
      <Contact s={s} />
      <p className={styles.confidential}>Confidential. Yali Capital. Not for distribution.</p>
    </div>
  );
}
