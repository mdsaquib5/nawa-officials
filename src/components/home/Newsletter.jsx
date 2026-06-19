'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 800);
  };

  return (
    <section className="nw-news-section" aria-label="Newsletter sign up">
      {/* Centering subscription contents using your custom container class */}
      <div className="container">
        <div className="nw-news-content">
          <span className="eyebrow">Join the Family</span>
          <h2 className="nw-news-title">Subscribe to our newsletters</h2>
          <p className="nw-news-subtitle">
            Be the first to know about new collections, heritage drops, and exclusive coupon updates.
          </p>

          {status === 'success' ? (
            <div className="nw-news-success" role="alert">
              <span className="nw-news-success-icon">✓</span>
              <div>
                <p className="nw-news-success-title">Welcome to Nawa!</p>
                <p className="nw-news-success-text">Thank you for subscribing. Check your inbox for your 17% discount code.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="nw-news-form">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
                className="nw-news-input"
                aria-label="Email address"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Joining...' : 'Subscribe'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
