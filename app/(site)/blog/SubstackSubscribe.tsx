'use client';

import { useState } from 'react';
import { SUBSTACK_URL } from './constants';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function SubstackSubscribe({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    const trimmed = email.trim().toLowerCase();
    const subscribeUrl = `${SUBSTACK_URL}/subscribe?${new URLSearchParams({
      email: trimmed,
    }).toString()}`;

    try {
      const response = await fetch(`${SUBSTACK_URL}/api/v1/free`, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          referrer: window.location.href,
          first_url: window.location.href,
          first_referrer: document.referrer || window.location.href,
          utm_source: 'blog',
          utm_medium: 'web',
        }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage('You’re subscribed. Check your inbox to confirm.');
        setEmail('');
        return;
      }
    } catch {
      // CORS or network — fall through to Substack subscribe page
    }

    setStatus('success');
    setMessage('Opening Substack to finish subscribing…');
    window.open(subscribeUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={`blog-subscribe-card${compact ? ' blog-subscribe-card--compact' : ''}`}>
      <p className="blog-subscribe-kicker">Newsletter</p>
      <h3 className="blog-subscribe-title">Get posts by email</h3>
      {!compact && (
        <p className="blog-subscribe-lead">
          Same essays as on the blog, delivered on Substack. No spam — unsubscribe anytime.
        </p>
      )}
      <form className="blog-subscribe-form" onSubmit={onSubmit}>
        <label className="blog-subscribe-label" htmlFor="substack-email">
          Email
        </label>
        <div className="blog-subscribe-row">
          <input
            id="substack-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'loading'}
            required
          />
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? '…' : 'Subscribe'}
          </button>
        </div>
      </form>
      {message && (
        <p
          className={`blog-subscribe-message${
            status === 'error' ? ' blog-subscribe-message--error' : ''
          }`}
          role="status"
        >
          {message}
        </p>
      )}
      <p className="blog-subscribe-fineprint">
        Powered by{' '}
        <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">Substack</a>
      </p>
    </div>
  );
}
