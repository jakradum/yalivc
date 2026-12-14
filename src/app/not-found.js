import Image from 'next/image';
import Link from 'next/link';
import styles from './styles/not-found.module.css';
import SiteChrome from './components/SiteChrome';

export const metadata = {
  title: '404 — Yali Capital',
};

export default function NotFound() {
  return (
    <SiteChrome>
    <div className={styles.page}>
      <div className={styles.graphic}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/Schwarzschild.png"
          alt="Wireframe torus"
          className={styles.image}
        />
      </div>
      <h1 className={styles.heading}>
        You&rsquo;re in the 404<sup>th</sup> dimension
      </h1>
      <p className={styles.sub}>
        The page you&rsquo;re looking for may have crossed the event horizon.
      </p>
      <Link href="/" className={styles.link} aria-label="Home">
        Go back to yali.vc
      </Link>
    </div>
    </SiteChrome>
  );
}
