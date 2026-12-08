import styles from './fund-ii/fund-ii.module.css';

// Logo strip for companies that joined the portfolio too recently to be in the quarterly figures.
export default function RecentAdditions({ companies }) {
  if (!companies?.length) return null;
  return (
    <div className={styles.group}>
      <h3 className={styles.groupTitle}>Recent additions</h3>
      <div className={styles.grid3}>
        {companies.map((c) => (
          <div key={c.slug || c.name} className={styles.person}>
            <span className={`${styles.logoBox} ${styles.logoBoxLg}`} style={{ width: 120, flex: 'none' }}>
              {c.logoUrl ? <img src={c.logoUrl} alt={c.name} className={styles.logoImg} loading="lazy" /> : <span className={styles.logoInitial}>{c.name?.charAt(0)}</span>}
            </span>
            <div className={styles.personBody}>
              <h4 className={styles.personName}>{c.name}</h4>
              {c.sector && <span className={styles.statLabel}>{c.sector}</span>}
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>Joined too recently to be part of the quarterly figures. It will appear in the numbers once a full quarter is complete.</p>
    </div>
  );
}
