'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import styles from './PressBanner.module.css';

export default function PressBanner() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe-press', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      trackEvent('press_signup_submit', { status: 'success', location: 'press_release' });
    } catch {
      setStatus('error');
      trackEvent('press_signup_submit', { status: 'error', location: 'press_release' });
    }
  };

  return (
    <aside className={styles.banner}>
      <p className={styles.text}>Want press updates directly in your inbox?</p>
      {status === 'success' ? (
        <p className={styles.note} role="status">Thank you for subscribing.</p>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            aria-label="Email address"
            autoComplete="email"
            className={styles.input}
          />
          <button type="submit" className={styles.button} disabled={status === 'loading'}>
            Subscribe
          </button>
        </form>
      )}
      {status === 'error' && <p className={styles.note} role="alert">Something went wrong. Please try again.</p>}
    </aside>
  );
}
