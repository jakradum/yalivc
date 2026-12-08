import Link from 'next/link';
import styles from './dataroom.module.css';

// Wayfinding in the partners portal's style: a boxed back button to the parent (drawn chevron,
// uppercase mono label), then the full trail as plain labels. Trail is [label, href?] pairs after
// the "Data Room" root; the last item is the current page.
export default function Breadcrumb({ trail = [] }) {
  const items = [['Data Room', '/dataroom'], ...trail];
  const parent = items.length > 1 ? [...items].slice(0, -1).reverse().find(([, href]) => href) : null;
  return (
    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
      {parent && (
        <Link href={parent[1]} className={styles.crumbBack}>
          <svg className={styles.crumbPointer} viewBox="0 0 7 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 1 1 6l5 5" /></svg>
          <span className={styles.crumbLabel}>{parent[0]}</span>
        </Link>
      )}
      <ol className={styles.crumbTrail}>
        {items.map(([label, href], i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${label}-${i}`} className={styles.crumbItem} aria-current={last ? 'page' : undefined}>
              {i > 0 && <span className={styles.crumbSep} aria-hidden="true">/</span>}
              {last || !href ? <span className={styles.crumbCurrent}>{label}</span> : <Link href={href} className={styles.crumbLink}>{label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
