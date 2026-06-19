'use client';

import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      padding: 'var(--s-6) var(--s-5)',
      fontFamily: 'var(--sans)',
      backgroundColor: 'var(--blush)'
    }}>
      <span style={{ fontSize: '4rem', color: 'var(--maroon)', marginBottom: 'var(--s-3)' }}>✿</span>
      <h1 style={{
        fontFamily: 'var(--serif)',
        fontSize: '2.5rem',
        color: 'var(--maroon)',
        marginBottom: 'var(--s-2)'
      }}>
        Page Not Found
      </h1>
      <p style={{
        color: 'var(--ink-soft)',
        fontSize: '1.05rem',
        maxWidth: '420px',
        lineHeight: '1.6',
        marginBottom: 'var(--s-5)'
      }}>
        The piece or page you are looking for doesn't exist. It might have been moved or is currently out of stock.
      </p>
      <Link href="/shop" className="nw-btn primary lg">
        Browse All Designs
      </Link>
    </div>
  );
}
