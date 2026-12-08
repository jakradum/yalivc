'use client';

import styles from './dataroom.module.css';
import { trackEvent } from '@/lib/analytics';

// One document row inside a tile. Same open behaviour as the old table rows:
// desktop opens the in-page PDF viewer, mobile and internal pages navigate.
// The PDF button is the partners portal's Downloads button.
export default function DrTileDoc({ href, label, meta, latest, download, view }) {
  // `view` rows go to another data room page; everything else is a PDF (its URL is also a
  // /dataroom/file/ path, so the URL cannot tell them apart).
  const isInternalPage = !!view;

  // PDF rows are not links: the data room's page loader starts on every link click and only
  // stops when the page changes, and a PDF opens in the viewer (or downloads) without that.
  function openPdf(e) {
    if (e.target.closest('[data-dl]')) return;
    trackEvent('dataroom_document_open', { label });
    if (window.innerWidth >= 768) {
      document.dispatchEvent(new CustomEvent('drOpenPdf', { detail: { url: href, label } }));
    } else {
      window.location.href = href;
    }
  }
  const Row = isInternalPage ? 'a' : 'div';
  const rowProps = isInternalPage
    ? { href }
    : {
        role: 'link',
        tabIndex: 0,
        onClick: openPdf,
        onKeyDown: (e) => { if (e.key === 'Enter') openPdf(e); },
      };

  return (
    <Row className={styles.tileDoc} {...rowProps}>
      <span className={styles.tileDocName}>
        {label}
        {(meta || latest) && (
          <span className={styles.tileDocMeta}>
            {meta}
            {latest && <span className={styles.tileLatest}>Latest</span>}
          </span>
        )}
      </span>
      {view ? (
        <span className={styles.tileButton}>View</span>
      ) : (
        <span
          data-dl
          className={styles.tileButton}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = download; }}
        >
          <svg className={styles.tilePdfIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C5.47 2 4.96 2.21 4.59 2.59C4.21 2.96 4 3.47 4 4V20C4 20.53 4.21 21.04 4.59 21.41C4.96 21.79 5.47 22 6 22H18C18.53 22 19.04 21.79 19.41 21.41C19.79 21.04 20 20.53 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 18V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 15L12 18L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          PDF
        </span>
      )}
    </Row>
  );
}
