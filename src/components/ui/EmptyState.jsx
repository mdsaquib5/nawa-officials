'use client';

import React from 'react';
import Link from 'next/link';

export default function EmptyState({
  icon = '✿',
  title = 'No items found',
  message = 'Explore our catalog for other collections.',
  actionLabel,
  actionHref
}) {
  return (
    <div className="nw-empty-container">
      <span className="nw-empty-icon">{icon}</span>
      <h3 className="nw-empty-title">{title}</h3>
      <p className="nw-empty-message">{message}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="nw-btn primary md">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
