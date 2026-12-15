// Yali design kit v0.3: React wrappers for yali-kit.css. Import the CSS once at the app root.
import React from 'react';
import NextLink from 'next/link';
import './kit.css';
const cx = (...a) => a.filter(Boolean).join(' ');

const P = {
  open: 'M2 10L10 2M4 2H10V8', down: 'M6 1V9M3 6L6 9L9 6M2 11.5H10', up: 'M6 9V1M3 4L6 1L9 4M2 11.5H10',
  x: 'M2 2L10 10M10 2L2 10', chevron: 'M3 4.5L6 7.5L9 4.5',
};
// open = 45 degree arrow (leaves or submits), down/up = download/upload, x = remove
export const Arrow = ({ kind = 'open' }) => <svg className="y-ar" viewBox="0 0 12 12" aria-hidden="true"><path d={P[kind]} /></svg>;

export const Button = ({ arrow, variant, children, ...p }) => (
  <button className={cx('y-btn', variant && `y-btn--${variant}`)} {...p}>{arrow === 'up' || arrow === 'down' || arrow === 'x' ? <Arrow kind={arrow} /> : null}{children}{arrow === 'open' ? <Arrow /> : null}</button>
);
const A = ({ href, ...p }) => (typeof href === 'string' && href.startsWith('/') ? <NextLink href={href} {...p} /> : <a href={href} {...p} />);
export const Link = ({ arrow, children, ...p }) => (
  <A className="y-link" {...p}>{arrow === 'down' || arrow === 'up' ? <Arrow kind={arrow} /> : null}{children}{arrow === 'open' ? <Arrow /> : null}</A>
);
export const Segmented = ({ options, value, onChange }) => (
  <span className="y-seg">{options.map((o) => <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</span>
);
export const Field = ({ label, help, error, as: As = 'input', ...p }) => (
  <label className="y-field"><span className="y-label">{label}</span><As className="y-in" aria-invalid={!!error} {...p} />{(error || help) && <span className={cx('y-help', error && 'y-help--err')}>{error || help}</span>}</label>
);
export const Check = ({ label, ...p }) => <label className="y-choice"><input type="checkbox" className="y-check" {...p} />{label}</label>;
export const Radio = ({ label, ...p }) => <label className="y-choice"><input type="radio" className="y-radio" {...p} />{label}</label>;
export const Switch = ({ label, ...p }) => <label className="y-choice"><input type="checkbox" className="y-switch" {...p} />{label}</label>;

// columns: [{key, label, align:'right'?}]; rows: objects; foot: optional object for the total row
export const Table = ({ columns, rows, foot }) => (
  <table className="y-table y-bleed"><thead><tr>{columns.map((c) => <th key={c.key} className={c.align === 'right' ? 'y-r' : ''}>{c.label}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={r.id ?? i}>{columns.map((c) => <td key={c.key} className={c.align === 'right' ? 'y-r' : ''}>{r[c.key]}</td>)}</tr>)}</tbody>
    {foot && <tfoot><tr>{columns.map((c) => <td key={c.key} className={c.align === 'right' ? 'y-r' : ''}>{foot[c.key]}</td>)}</tr></tfoot>}</table>
);
export const Card = ({ logo, title, sub, tag, children, figures = [], ...p }) => (
  <div className="y-card" {...p}>
    <div className="y-card-head">{logo && <i className="y-logo">{logo}</i>}<div><b className="y-d3">{title}</b>{sub && <span className="y-sub">{sub}</span>}</div>{tag}</div>
    {children && <p className="y-body y-small">{children}</p>}
    {figures.length > 0 && <div className="y-figs">{figures.map(([k, v]) => <div key={k}><span className="y-sub">{k}</span><b className="y-num">{v}</b></div>)}</div>}
  </div>
);
export const Stat = ({ value, label }) => <div className="y-stat"><b className="y-big">{value}</b><span className="y-sub">{label}</span></div>;
// status: watch | park | pass | ignore | portfolio | (none = plain outline)
export const Tag = ({ status, children }) => <span className={cx('y-tag', status && `y-tag--${status}`)}>{children}</span>;
export const Note = ({ error, children }) => <div className={cx('y-note', error && 'y-note--error')}>{children}</div>;
export const Banner = ({ children }) => <div className="y-banner y-bleed">{children}</div>;
// Board: columns=[{title, cards:[node]}]
export const Board = ({ columns }) => (
  <div className="y-board y-bleed">{columns.map((c) => <div className="y-col" key={c.title}><div className="y-col-head">{c.title} {c.cards.length}</div>{c.cards}</div>)}</div>
);
export const Frame = ({ section, document: doc, pageNo, children }) => (
  <div className="y-app"><div className="y-top"><span>YALI CAPITAL</span><i /><span>{section}</span></div>{children}
    {doc && <div className="y-foot"><span>CONFIDENTIAL</span><span className="y-pageno">Page {pageNo}</span></div>}</div>
);

// ---- v0.3 ----
export const Sidebar = ({ items, current }) => (
  <nav className="y-side">{items.map((i) => <a key={i.href} href={i.href} className={i.sub ? 'y-sub1' : undefined} aria-current={i.href === current ? 'page' : undefined}>{i.label}</a>)}</nav>
);
export const Crumbs = ({ items }) => <nav className="y-crumbs y-bleed" aria-label="Breadcrumb">{items.map((i, n) => n < items.length - 1 ? <a key={i.href} href={i.href}>{i.label}</a> : <span key={i.label} aria-current="page">{i.label}</span>)}</nav>;
// Tabs and in-page section nav. items=[{label, href|onClick, current}]; sticky for section navigation.
export const Tabs = ({ items, sticky }) => (
  <div className={cx('y-tabs y-bleed', sticky && 'y-tabs--sticky')} role="tablist">{items.map((i) => i.href
    ? <a key={i.label} href={i.href} aria-current={i.current ? 'true' : undefined}>{i.label}</a>
    : <button key={i.label} type="button" role="tab" aria-selected={!!i.current} onClick={i.onClick}>{i.label}</button>)}</div>
);
export const Dialog = ({ title, children, actions }) => (
  <div className="y-dialog" role="dialog" aria-modal="true" aria-label={title}><div className="y-dialog-body"><h2 className="y-d2">{title}</h2>{children}</div><div className="y-dialog-foot">{actions}</div></div>
);
export const Drawer = ({ title, onClose, children }) => (
  <aside className="y-drawer" role="dialog" aria-label={title}><div className="y-drawer-head"><b className="y-d3">{title}</b><Button variant="bare" arrow="x" onClick={onClose}>Close</Button></div><div className="y-drawer-body">{children}</div></aside>
);
// kind: 'empty' | 'error' | 'loading'. For loading pass the existing YaliBlueprintLoader as children.
export const State = ({ kind = 'empty', action, children }) => (
  <div className={cx('y-state', kind === 'error' && 'y-state--error', kind === 'loading' && 'y-state--loading')}>{kind === 'loading' ? children : <p className="y-body">{children}</p>}{action}</div>
);
export const Hero = ({ title, children, red }) => <section className={cx('y-hero y-bleed', red && 'y-hero--red')}><h1 className="y-d1">{title}</h1>{children}</section>;
export const List = ({ rows, kv }) => <div className={cx('y-list y-bleed', kv && 'y-list--kv')}>{rows.map((r, i) => <div key={i}>{kv ? <><span>{r[0]}</span><b>{r[1]}</b></> : r}</div>)}</div>;
export const Disclosure = ({ title, open, onToggle, children }) => (
  <div className="y-disc y-bleed"><button type="button" aria-expanded={open} onClick={onToggle}><span>{title}</span><span className="y-small">{open ? 'Hide' : 'Show'} <Arrow kind={open ? 'up' : 'down'} /></span></button>{open && <div className="y-disc-panel">{children}</div>}</div>
);
export const Menu = ({ children }) => <div className="y-menu">{children}</div>;
export const Tooltip = ({ children }) => <span className="y-tip" role="tooltip">{children}</span>;
export const Steps = ({ steps, current }) => <div className="y-steps y-bleed">{steps.map((s, i) => <span key={s} className={i < current ? 'y-done' : undefined} aria-current={i === current ? 'step' : undefined}>{i + 1} {s}</span>)}</div>;
export const Quote = ({ quote, name }) => <blockquote className="y-quote y-bleed"><p>{quote}</p><cite>{name}</cite></blockquote>;

// ---- v0.3 ----
export const Avatar = ({ size = 48, src, initials }) => <span className={`y-avatar y-avatar--${size}`}>{src ? <img src={src} alt="" /> : initials}</span>;
export const MediaCard = ({ media, children, caption }) => <div className="y-card y-card--media"><div className="y-card-media">{media}</div>{caption ? <div className="y-card-cap">{caption}</div> : <div className="y-card-text">{children}</div>}</div>;
export const FillerCard = () => <div className="y-card y-card--filler" aria-hidden="true" />;
export const AppShell = ({ section, account, sidebar, children }) => (
  <div className="y-shell"><div className="y-top"><span>YALI CAPITAL</span><i /><span>{section}</span>{account}</div><div className="y-shell-main">{sidebar}<main>{children}</main></div></div>
);
export const Auth = ({ title, children }) => <div className="y-auth"><h1 className="y-d3">{title}</h1>{children}</div>;
export const OtpInput = ({ length = 6, value = '', onChange }) => (
  <div className="y-otp">{Array.from({ length }).map((_, i) => <input key={i} inputMode="numeric" maxLength={1} value={value[i] || ''} onChange={(e) => onChange?.(value.slice(0, i) + e.target.value + value.slice(i + 1))} aria-label={`Digit ${i + 1}`} />)}</div>
);
export const DocPage = ({ date, pageNo, children }) => (
  <div className="y-doc"><div className="y-top"><span>YALI CAPITAL</span><i /><span>{date}</span></div><div className="y-doc-body">{children}</div><div className="y-foot"><span>CONFIDENTIAL</span><span className="y-pageno">Page {pageNo}</span></div></div>
);
export const SaveBar = ({ message = 'Unsaved changes', onDiscard, onSave }) => <div className="y-savebar"><span className="y-body y-small">{message}</span><span className="y-row"><Button variant="text" onClick={onDiscard}>Discard</Button><Button onClick={onSave}>Save</Button></span></div>;
export const DocFooter = ({ left = 'CONFIDENTIAL', right }) => <div className="y-docfoot y-bleed"><span>{left}</span><span>{right}</span></div>;
export const Slide = ({ title, section, no, red, children }) => red
  ? <section className="y-slide y-slide--red"><h1 className="y-d1">{title}</h1>{children}<span className="y-slide-no">{no}</span></section>
  : <section className="y-slide"><div className="y-slide-top"><span>YALI CAPITAL</span><i /><span>{section}</span></div><div className="y-slide-body"><h2 className="y-d3">{title}</h2>{children}</div><span className="y-slide-no">{no}</span></section>;

// ---- Layout primitives: the only way a page arranges things ----
const GAPS = ['xs', 's', 'm', 'l', 'xl'];
const gapClass = (g) => (GAPS.includes(g) ? `y-gap-${g}` : undefined);
export const Page = ({ section, account, sidebar, children }) => (
  <div className="y-page y-app"><div className="y-top y-bleed"><span>YALI CAPITAL</span><i />{section && <span>{section}</span>}{account}</div>
    {sidebar ? <div className="y-sidewrap y-bleed">{sidebar}<main>{children}</main></div> : <main>{children}</main>}</div>
);
export const Section = ({ title, children }) => <section className="y-section">{title && <Heading level={2}>{title}</Heading>}{children}</section>;
export const Stack = ({ gap = 'm', children }) => <div className={cx('y-stack', gapClass(gap))}>{children}</div>;
export const Row = ({ gap = 'm', align, children }) => <div className={cx('y-row', gapClass(gap), align === 'end' && 'y-row--end', align === 'between' && 'y-row--between', align === 'top' && 'y-row--top')}>{children}</div>;
export const Grid = ({ cols = 2, gap = 'l', children }) => <div className={cx('y-grid', `y-cols-${[1, 2, 3, 4].includes(cols) ? cols : 2}`, gapClass(gap))}>{children}</div>;
export const Heading = ({ level = 2, children }) => { const T = `h${[1, 2, 3].includes(level) ? level : 2}`; return <T className={`y-d${[1, 2, 3].includes(level) ? level : 2}`}>{children}</T>; };
export const Text = ({ size, mono, grey, bold, children }) => <p className={cx('y-body', size === 'small' && 'y-text--small', mono && 'y-text--mono', grey && 'y-text--grey', bold && 'y-text--bold')}>{children}</p>;
