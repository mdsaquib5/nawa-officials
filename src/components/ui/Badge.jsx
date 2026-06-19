'use client';

import React from 'react';

const tagLabels = {
  new: 'New In',
  bestseller: 'Bestseller',
  restock: 'Restocked',
  'odisha-edit': 'Odisha Edit'
};

export default function Badge({ type }) {
  const label = tagLabels[type] || type;

  return (
    <span className={`nw-badge ${type}`}>
      {type === 'odisha-edit' && <span className="nw-badge-icon">✿</span>}
      {label}
    </span>
  );
}
