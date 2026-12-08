'use client';

import { useEffect, useState } from 'react';
import styles from './WiderScreenNotice.module.css';

// Same notice as the partners portal: on small screens, a small dismissible note that the page is
// best viewed on a wider screen. Shown once per browser session.
export default function WiderScreenNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('mobile-notice-dismissed') === '1'; } catch {}
    const check = () => setShow(window.innerWidth < 768 && !dismissed);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!show) return null;
  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <p className={styles.text}>This page is best viewed on wider screens.</p>
        <button
          type="button"
          className={styles.btn}
          onClick={() => {
            try { sessionStorage.setItem('mobile-notice-dismissed', '1'); } catch {}
            setShow(false);
          }}
        >Ok</button>
      </div>
    </div>
  );
}
