import { Fragment } from 'react';
import ExitedTag from '../../../components/exited-tag';
import {
  fmt, fmtCr, fmtPct, fmtDate, fmtMonthYear, fmtDateMonthYear, quarterFYLabel, roundNameToLabel,
  getTotalInvestment, getLatestRoundLabel, getLatestOwnership, getInitialInvestmentDate,
} from '@/lib/generateQuarterlyPdf';
import { isQuarterBefore, getMostRecentPastQuarterWithValue } from '@/lib/quarterly-utils';
import styles from '../fund-ii/fund-ii.module.css';
import own from './fund-i.module.css';
import RecentAdditions from '../RecentAdditions';

// Web version of the quarterly report PDF. Same data, same rules, same sections as
// src/lib/generateQuarterlyPdf.js: nothing here that the PDF does not show.

function Rich({ blocks }) {
  if (!blocks) return null;
  if (typeof blocks === 'string') return blocks.trim() ? <p className={own.p}>{blocks}</p> : null;
  if (!Array.isArray(blocks)) return null;
  const out = [];
  let list = [];
  let listType = null;
  const flush = () => {
    if (!list.length) return;
    const Tag = listType === 'number' ? 'ol' : 'ul';
    out.push(<Tag key={`l${out.length}`} className={own.list}>{list}</Tag>);
    list = [];
    listType = null;
  };
  blocks.forEach((b, i) => {
    if (b._type !== 'block') return;
    const inline = (b.children || []).map((c, j) => {
      const marks = c.marks || [];
      const def = (b.markDefs || []).find((d) => marks.includes(d._key) && d._type === 'link');
      let t = c.text || '';
      if (marks.includes('strong')) t = <strong>{t}</strong>;
      if (marks.includes('em')) t = <em>{t}</em>;
      if (def) t = <a href={def.href} target="_blank" rel="noopener noreferrer" className={styles.mail}>{t}</a>;
      return <Fragment key={j}>{t}</Fragment>;
    });
    if (b.listItem) {
      if (listType && listType !== b.listItem) flush();
      listType = b.listItem;
      list.push(<li key={i}>{inline}</li>);
      return;
    }
    flush();
    if (b.style === 'h3') out.push(<h3 key={i} className={styles.groupTitle}>{inline}</h3>);
    else if (b.style === 'h4') out.push(<h4 key={i} className={own.h4}>{inline}</h4>);
    else if ((b.children || []).some((c) => (c.text || '').trim())) out.push(<p key={i} className={own.p}>{inline}</p>);
  });
  flush();
  return <>{out}</>;
}

function Footnotes({ items, tableType }) {
  const list = (items || []).filter((f) => (!tableType || f.tableType === tableType) && f.text);
  if (!list.length) return null;
  return <div className={own.footnotes}>{list.map((f, i) => <p key={i}>{f.marker ? `${f.marker} ` : ''}{f.text}</p>)}</div>;
}

const Sup = ({ m }) => (m ? <sup className={own.sup}>{m}</sup> : null);

function Section({ id, title, children }) {
  return (
    <section id={id} className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function CoverNote({ report }) {
  const sig = report.signatory;
  const parts = [
    ['Investment Activity', report.investmentActivityNotes],
    ['Portfolio Highlights', report.portfolioHighlightsNotes],
    ['Ecosystem & Tailwinds', report.ecosystemNotes],
    ['Closing Note', report.closingNotes],
  ].filter(([, b]) => b && (!Array.isArray(b) || b.length));
  return (
    <Section id="cover-note" title="Cover note">
      {report.coverNoteGreeting && <p className={own.p}>{report.coverNoteGreeting}</p>}
      <Rich blocks={report.coverNoteIntro} />
      {parts.map(([t, b]) => (
        <div key={t} className={styles.group}>
          <h3 className={styles.groupTitle}>{t}</h3>
          <Rich blocks={b} />
        </div>
      ))}
      {sig?.name && <p className={own.p}>With regards,<br /><strong>{sig.name}</strong><br />{sig.role}</p>}
      <p className={styles.note}>This report is for your eyes only, and is not meant to be shared, printed or reproduced in any manner, as the data you are about to read is strictly confidential. We appreciate your discretion in this matter.</p>
    </Section>
  );
}

function FundSummary({ fundSettings, fundMetrics, report, asOf }) {
  const size = fundSettings?.targetFundSizeINR ?? fundSettings?.fundSizeAtClose;
  const mark = (name) => (report.fundSummaryFootnotes || []).find((f) => f.fieldName === name && f.marker)?.marker;
  const m = fundMetrics;
  const num = (v, suffix = '') => (v != null ? `${fmt(v)}${suffix}` : '—');
  const rows = [
    ['First close date', fmtDate(fundSettings?.firstCloseDate)],
    ['Final close date', fmtDate(fundSettings?.finalCloseDate)],
    ['Combined fund size', size != null ? fmt(size) : '—'],
    ['Amount drawn down', num(m.amountDrawnDown)],
    ['Total invested in portfolio', num(m.totalInvestedInPortfolio)],
    ['Fair Market Value of Portfolio Investments (including realized value)', <>{num(m.fmvOfPortfolio)}<Sup m={mark('fmv')} /></>],
    ['Number of portfolio companies', `${m.numberOfPortfolioCompanies ?? '—'}${m.numberOfExitedCompanies > 0 ? ` (${m.numberOfExitedCompanies} exited)` : ''}`],
    ['Amount returned (including passive income returned)', num(m.amountReturned)],
    ['MOIC', num(m.moic, 'x')],
    ['TVPI', num(m.tvpi, 'x')],
    ['DPI', num(m.dpi, 'x')],
    ...(m.rvpi != null ? [['RVPI', `${fmt(m.rvpi)}x`]] : []),
  ];
  const kpis = [['MOIC', num(m.moic, 'x')], ['TVPI', num(m.tvpi, 'x')], ['DPI', num(m.dpi, 'x')]];
  return (
    <Section id="fund-summary" title="Fund summary">
      <p className={styles.note}>
        {size != null ? `Combined size of both funds at final close: ₹${Number.isInteger(size) ? size : fmt(size, 0)} crore` : `As of ${asOf}`}
      </p>
      <div className={styles.grid3}>
        {kpis.map(([l, v]) => (
          <div key={l} className={styles.stat}>
            <span className={styles.statValue}>{v}</span>
            <span className={styles.statLabel}>{l}</span>
          </div>
        ))}
      </div>
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.tableHead}`}>
          <thead><tr><th>As of {asOf}</th><th className={styles.num}>Amount in ₹ crores</th></tr></thead>
          <tbody>{rows.map(([l, v]) => <tr key={l}><td>{l}</td><td className={styles.num}>{v}</td></tr>)}</tbody>
        </table>
      </div>
      <Footnotes items={report.fundSummaryFootnotes} />
    </Section>
  );
}

function PortfolioTable({ companies, report, recent }) {
  return (
    <Section id="portfolio-investments" title="Portfolio investments">
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.tableHead}`}>
          <thead>
            <tr><th>#</th><th>Company</th><th>Sector</th><th>Initial investment date</th><th className={styles.num}>Yali investment</th><th className={styles.num}>Fully diluted ownership (%)</th></tr>
          </thead>
          <tbody>
            {companies.map((c, i) => {
              const own_ = c.quarterData?.currentOwnershipPercent ?? getLatestOwnership(c);
              const conf = c.quarterData?.currentOwnershipConfidential;
              const mk = (report.portfolioSummaryFootnotes || []).find((f) => f.fieldName === 'ownership' && f.companySlug && f.companySlug === c.slug && f.marker)?.marker;
              const total = getTotalInvestment(c);
              return (
                <tr key={c.slug || c.name}>
                  <td>{i + 1}</td>
                  <td><a href={`#co-${c.slug}`} className={own.plain}>{c.entityName || c.name}</a> <ExitedTag exited={c.isExited === true} size="sm" /></td>
                  <td>{c.sector || '—'}</td>
                  <td>{fmtDateMonthYear(getInitialInvestmentDate(c))}</td>
                  <td className={styles.num}>{total ? fmtCr(total) : '—'}</td>
                  <td className={styles.num}>{conf ? '**' : c.quarterData?.currentOwnershipLabel ? <>{c.quarterData.currentOwnershipLabel}<Sup m={mk} /></> : own_ != null ? <>{fmt(own_)}<Sup m={mk} /></> : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Footnotes items={report.portfolioSummaryFootnotes} />
      <RecentAdditions companies={recent} />
    </Section>
  );
}

function Company({ company, quarter, fiscalYear }) {
  const qd = company.quarterData;
  const rounds = (company.investmentRounds || []).filter((r) => r.roundName);
  const total = getTotalInvestment(company);
  const ownership = qd?.currentOwnershipPercent ?? getLatestOwnership(company);
  const fmv = qd?.currentFMV ?? getMostRecentPastQuarterWithValue(company, quarter, fiscalYear, 'currentFMV')?.currentFMV;
  const moic = qd?.multipleOfInvestment;
  const roundMoics = qd?.roundMoics || [];
  const fns = qd?.tableFootnotes || null;
  const fn = (tableType, fieldName) => fns?.find((f) => f.tableType === tableType && f.fieldName === fieldName && f.marker)?.marker;
  const moicMark = (qd?.tableFootnotes || []).find((f) => f.fieldName === 'snapshot-moic' && f.marker)?.marker;
  const latest = rounds[rounds.length - 1];
  const coInvestors = (latest?.coInvestors || []).filter((c) => c?.name)
    .sort((a, b) => ((a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity)) || a.name.localeCompare(b.name)).map((c) => c.name);

  const key = (u) => parseInt((u.fiscalYear || '').replace('FY', '') || '0', 10) * 10 + parseInt((u.quarter || 'Q0').replace('Q', ''), 10);
  const updates = [...(company.quarterlyUpdates || [])].sort((a, b) => key(b) - key(a));
  const cur = updates.find((u) => u.quarter === quarter && u.fiscalYear === fiscalYear);
  const prevAll = updates.filter((u) => isQuarterBefore(u.quarter, u.fiscalYear, quarter, fiscalYear) && u.updateNotes);
  const prev = quarter === 'Q1' ? prevAll.slice(0, 2) : prevAll.filter((u) => u.fiscalYear === fiscalYear);
  const about = company.aboutCompany || company.detail || '';

  const curFinConf = cur?.revenueConfidential && cur?.patConfidential;
  const finRaw = company.isRevenueMaking
    ? updates.filter((u) => !isQuarterBefore(quarter, fiscalYear, u.quarter, u.fiscalYear)
        && (u.revenueINR != null || u.patINR != null || u.revenueConfidential || u.patConfidential)).slice(0, 5)
    : [];
  const fin = curFinConf ? finRaw.filter((u) => !(u.quarter === quarter && u.fiscalYear === fiscalYear)) : finRaw;
  const hasRevPat = fin.some((u) => u.revenueINR != null || u.patINR != null || u.revenueConfidential || u.patConfidential);
  const km = company.isRevenueMaking ? (cur?.keyMetrics || qd?.keyMetrics || []) : [];

  // KPI strip, as in the PDF
  const kpis = [];
  const kMoic = qd?.moicConfidential ? null : moic;
  if (kMoic != null) kpis.push(['Multiple', `${fmt(kMoic)}x`]);
  if (!cur?.revenueConfidential) {
    if (!company.isRevenueMaking) kpis.push(['Financials', 'Pre-revenue']);
    else if (cur?.revenueINR != null) {
      kpis.push(['Revenue', fmtCr(cur.revenueINR)]);
      if (cur.patINR != null) kpis.push(['PAT', cur.patINR < 0 ? `₹-${fmt(Math.abs(cur.patINR))} Cr` : fmtCr(cur.patINR)]);
    }
  }
  if (!cur?.teamSizeConfidential && cur?.teamSize != null) kpis.push(['Team size', String(cur.teamSize)]);

  const rdFields = [
    ['Pre-money valuation', 'rounds-premoney', (r) => (r.preMoneyValuation != null ? fmtCr(r.preMoneyValuation) : '—')],
    ['Total round size', 'rounds-size', (r) => (r.totalRoundSize != null ? fmtCr(r.totalRoundSize) : '—')],
    ['Post-money valuation', 'rounds-postmoney', (r) => (r.postMoneyValuation != null ? fmtCr(r.postMoneyValuation) : '—')],
    ["Yali's investment", 'rounds-yali-investment', (r) => (r.yaliInvestment != null ? fmtCr(r.yaliInvestment) : '—')],
    ["Yali's ownership in %", 'rounds-ownership', (r) => (r.yaliOwnershipLabel ? r.yaliOwnershipLabel : r.yaliOwnership != null ? fmt(r.yaliOwnership) : '—')],
    ...(roundMoics.length ? [['MOIC', null, (r) => { const m = roundMoics.find((x) => x.roundName === r.roundName)?.moic; return m != null ? `${fmt(m)}x` : '—'; }]] : []),
  ];

  const snapshot = [
    [<>Latest funding round<Sup m={fn('snapshot', 'snapshot-latest-round')} /></>, getLatestRoundLabel(company)],
    [<>Total investment<Sup m={fn('snapshot', 'snapshot-total-investment')} /></>, total ? fmtCr(total) : '—'],
    [<>Ownership (FD)<Sup m={fn('snapshot', 'snapshot-ownership')} /></>, qd?.currentOwnershipConfidential ? '**' : qd?.currentOwnershipLabel ? `${qd.currentOwnershipLabel}%` : fmtPct(ownership)],
    [<>Current FMV<Sup m={fn('snapshot', 'snapshot-fmv')} /></>, qd?.currentFMVConfidential ? '**' : fmv != null ? fmtCr(fmv) : '—'],
    ...(qd?.moicConfidential ? [] : roundMoics.map((rm) => [<>MOIC {roundNameToLabel(rm.roundName)}<Sup m={moicMark} /></>, rm.moic != null ? `${fmt(rm.moic)}x` : '—'])),
    ...(moic != null ? [[<>MOIC cumulative<Sup m={moicMark} /></>, qd?.moicConfidential ? '**' : `${fmt(moic)}x`]] : []),
    ...(coInvestors.length ? [[<>Key co-investors<Sup m={fn('snapshot', 'snapshot-coinvestors')} /></>, coInvestors.join(', ')]] : []),
  ];

  return (
    <div id={`co-${company.slug}`} className={`${styles.tile} ${own.company}`}>
      <div className={styles.tileHeader}>
        <span className={`${styles.logoBox} ${styles.logoBoxLg}`}>
          {company.logo ? <img src={company.logo} alt={company.name} className={styles.logoImg} loading="lazy" /> : <span className={styles.logoInitial}>{(company.name || '?')[0]}</span>}
        </span>
        <div className={styles.tileInfo}>
          <h3 className={styles.tileTitle}>{company.entityName || company.name} <ExitedTag exited={company.isExited === true} size="sm" /></h3>
          {company.sector && <span className={styles.tileSub}>{company.sector}</span>}
        </div>
      </div>

      <table className={styles.table}>
        <tbody>
          {snapshot.slice(0, 1).map(([l, v], i) => <tr key={`s${i}`}><td>{l}</td><td className={styles.num}>{v}</td></tr>)}
          {rounds.length > 0 && (
            <>
              <tr><td colSpan={2} className={own.rowHead}>Investment rounds</td></tr>
              {rounds.map((r) => (
                <tr key={r.roundName + (r.investmentDate || '')}>
                  <td>{r.roundLabel || roundNameToLabel(r.roundName)}{r.investmentDate ? ` (${fmtMonthYear(r.investmentDate)})` : ''}</td>
                  <td className={styles.num}>{r.yaliInvestment != null ? fmtCr(r.yaliInvestment) : '—'}</td>
                </tr>
              ))}
            </>
          )}
          {snapshot.slice(1).map(([l, v], i) => <tr key={`t${i}`}><td>{l}</td><td className={styles.num}>{v}</td></tr>)}
        </tbody>
      </table>
      <Footnotes items={fns} tableType="snapshot" />

      {about && (
        <div className={styles.group}>
          <h4 className={own.h4}>About the company</h4>
          <p className={own.p}>{about}</p>
        </div>
      )}

      <div className={styles.group}>
        <h4 className={own.h4}>Quarter updates</h4>
        {kpis.length > 0 && (
          <div className={styles.grid4}>
            {kpis.map(([l, v]) => (
              <div key={l} className={styles.stat}><span className={styles.statLabel}>{l}</span><span className={styles.statValue}>{v}</span></div>
            ))}
          </div>
        )}
        {cur?.updateNotes && (
          <>
            <span className={own.qLabel}>{quarterFYLabel(cur.quarter, cur.fiscalYear)}</span>
            <Rich blocks={cur.updateNotes} />
          </>
        )}
      </div>

      {prev.length > 0 && (
        <details className={own.prev}>
          <summary>Previous quarters</summary>
          {prev.map((u) => (
            <div key={u.quarter + u.fiscalYear} className={own.prevItem}>
              <span className={own.qLabel}>{quarterFYLabel(u.quarter, u.fiscalYear)}</span>
              <Rich blocks={u.updateNotes} />
            </div>
          ))}
        </details>
      )}

      {rounds.length > 0 && (
        <div className={styles.group}>
          <h4 className={own.h4}>Investment round details</h4>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableHead}`}>
              <thead><tr><th>Stage</th>{rounds.map((r) => <th key={r.roundName + (r.investmentDate || '')} className={styles.num}>{r.roundLabel || roundNameToLabel(r.roundName)}</th>)}</tr></thead>
              <tbody>
                {rdFields.map(([label, field, get]) => (
                  <tr key={label}>
                    <td>{label}{field && <Sup m={fn('rounds', field)} />}</td>
                    {rounds.map((r) => <td key={r.roundName + (r.investmentDate || '')} className={styles.num}>{get(r)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Footnotes items={fns} tableType="rounds" />
        </div>
      )}

      {(hasRevPat || km.length > 0) && (
        <div className={styles.group}>
          <h4 className={own.h4}>Financials / key metrics</h4>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableHead}`}>
              <thead><tr><th>Particulars</th>{fin.map((u) => <th key={u.quarter + u.fiscalYear} className={styles.num}>{quarterFYLabel(u.quarter, u.fiscalYear)}</th>)}</tr></thead>
              <tbody>
                {hasRevPat && (
                  <>
                    <tr><td>Revenue<Sup m={fn('financials', 'financials-revenue')} /></td>{fin.map((u) => <td key={u.quarter + u.fiscalYear} className={styles.num}>{u.revenueConfidential ? '**' : u.revenueINR != null ? fmt(u.revenueINR) : '—'}</td>)}</tr>
                    <tr><td>PAT<Sup m={fn('financials', 'financials-pat')} /></td>{fin.map((u) => <td key={u.quarter + u.fiscalYear} className={styles.num}>{u.patConfidential ? '**' : u.patINR == null ? '—' : u.patINR < 0 ? `(${fmt(Math.abs(u.patINR))})` : fmt(u.patINR)}</td>)}</tr>
                  </>
                )}
                {km.map((k, i) => (
                  <tr key={i}><td>{k.label}<Sup m={fn('financials', 'financials-metric')} /></td><td className={styles.num}>{k.value}</td>{fin.slice(1).map((u) => <td key={u.quarter + u.fiscalYear} className={styles.num}>—</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>All figures in ₹ Cr</p>
          <Footnotes items={fns} tableType="financials" />
        </div>
      )}
    </div>
  );
}

const shortDate = (d) => {
  if (!d) return '—';
  const x = new Date(d);
  return `${x.getDate()} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][x.getMonth()]} '${String(x.getFullYear()).slice(2)}`;
};
const platform = (p) => (p === 'linkedin' ? 'LinkedIn' : p === 'twitter' ? 'Twitter / X' : p === 'video' ? 'Video' : 'Social');

function Media({ report, news, social }) {
  const feature = report.mediaFeature?.url ? report.mediaFeature : null;
  const items = news?.length ? news : [];
  const notes = Array.isArray(report.mediaNotes) && report.mediaNotes.length ? report.mediaNotes : null;
  if (!feature && !items.length && !social.length && !notes) return null;
  return (
    <Section id="media" title="In the media">
      {notes && <Rich blocks={notes} />}
      {feature && (
        <div className={styles.group}>
          {feature.title && <h3 className={styles.groupTitle}>{feature.title}</h3>}
          <Rich blocks={feature.blocks} />
          <a href={feature.url} target="_blank" rel="noopener noreferrer" className={styles.mail}>{feature.linkLabel || 'Watch on YouTube'}</a>
        </div>
      )}
      {items.length > 0 && (
        <ul className={styles.press}>
          {items.map((i, k) => (
            <li key={k}>
              {i.url ? (
                <a href={i.url} target="_blank" rel="noopener noreferrer" className={styles.pressRow}>
                  <span className={styles.pressPub}>{i.publicationName || (i.isVideo ? 'Video' : '')}</span>
                  <span className={styles.pressHead}>{i.headlineEdited}</span>
                  <span className={styles.pressDate}>{shortDate(i.date)}</span>
                </a>
              ) : (
                <div className={styles.pressRow}>
                  <span className={styles.pressPub}>{i.publicationName}</span>
                  <span className={styles.pressHead}>{i.headlineEdited}</span>
                  <span className={styles.pressDate}>{shortDate(i.date)}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {social.length > 0 && (
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Social updates</h3>
          <ul className={styles.press}>
            {social.map((s, k) => {
              const ex = s.excerpt ? (s.excerpt.length > 140 ? `${s.excerpt.slice(0, 140)}…` : s.excerpt) : '';
              const href = s.url || (s.platform === 'linkedin' ? 'https://linkedin.com/company/yalicapital' : null);
              const row = (
                <>
                  <span className={styles.pressPub}>{platform(s.platform)}</span>
                  <span className={styles.pressHead}>{ex}</span>
                  <span className={styles.pressDate}>{shortDate(s.date)}</span>
                </>
              );
              return <li key={k}>{href ? <a href={href} target="_blank" rel="noopener noreferrer" className={styles.pressRow}>{row}</a> : <div className={styles.pressRow}>{row}</div>}</li>;
            })}
          </ul>
        </div>
      )}
    </Section>
  );
}

function Contact({ fundSettings }) {
  const web = fundSettings?.website;
  const disp = web ? web.replace(/^https?:\/\//, '').replace(/\/$/, '') : null;
  const ir = fundSettings?.investorRelationsEmail;
  const extra = (fundSettings?.additionalContacts || []).filter((c) => c?.name);
  if (!disp && !ir && !extra.length) return null;
  return (
    <Section id="contact" title="Contact information">
      <ul className={own.contacts}>
        {disp && <li><a href={`${web}/newsroom`} target="_blank" rel="noopener noreferrer" className={styles.mail}>{disp}/newsroom</a> for all media coverage</li>}
        {ir && <li><a href={`mailto:${ir}`} className={styles.mail}>{ir}</a> for investor queries</li>}
        {disp && <li><a href={web} target="_blank" rel="noopener noreferrer" className={styles.mail}>{disp}</a> website</li>}
        {extra.map((c) => <li key={c.name}>{c.role || 'Contact'}: {c.name}{c.email && <>, <a href={`mailto:${c.email}`} className={styles.mail}>{c.email}</a></>}</li>)}
        {fundSettings?.fundName && <li>{fundSettings.fundName}</li>}
      </ul>
    </Section>
  );
}

export default function FundIView({ report, fundSettings, fundMetrics, portfolioCompanies, news, social, download, recent }) {
  const { quarter, fiscalYear } = report;
  const companies = [...portfolioCompanies].sort((a, b) => {
    const da = getInitialInvestmentDate(a) || '';
    const db = getInitialInvestmentDate(b) || '';
    if (!da && !db) return 0;
    if (!da) return 1;
    if (!db) return -1;
    return da < db ? -1 : da > db ? 1 : 0;
  });
  const asOf = report.reportingDate ? fmtMonthYear(report.reportingDate) : `${quarter} ${fiscalYear}`;
  const nav = [['cover-note', 'Cover note'], ['fund-summary', 'Fund summary'], ['portfolio-investments', 'Portfolio'], ['company-updates', 'Company updates'], ['media', 'Media'], ['contact', 'Contact']];
  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>Fund I Quarterly Report, {quarter} {fiscalYear}</h1>
          <p className={styles.heroSub}>{report.subtitle || fundSettings?.tagline || "Taking India's Deep Tech to new heights"} · As of {asOf} · Latest quarter</p>
        </div>
        {download}
      </header>
      <nav className={styles.nav} aria-label="Sections">
        {nav.map(([id, l]) => <a key={id} href={`#${id}`} className={styles.navLink}>{l}</a>)}
      </nav>
      <CoverNote report={report} />
      <FundSummary fundSettings={fundSettings} fundMetrics={fundMetrics} report={report} asOf={asOf} />
      <PortfolioTable companies={companies} report={report} recent={recent} />
      <Section id="company-updates" title="Portfolio company updates">
        <div className={own.companies}>
          {companies.map((c) => <Company key={c.slug || c.name} company={c} quarter={quarter} fiscalYear={fiscalYear} />)}
        </div>
      </Section>
      {report.pipelineNotes && Array.isArray(report.pipelineNotes) && report.pipelineNotes.length > 0 && (
        <Section id="pipeline" title="Pipeline summary"><Rich blocks={report.pipelineNotes} /></Section>
      )}
      <Media report={report} news={news} social={social} />
      <Contact fundSettings={fundSettings} />
      <p className={styles.confidential}>Confidential. Yali Capital. Not for distribution.</p>
    </div>
  );
}
