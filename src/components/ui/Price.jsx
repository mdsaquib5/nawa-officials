'use client';

import React from 'react';
import { formatPrice, discountPercent } from '@/lib/format';

export default function Price({ price, mrp, size = 'md' }) {
  const hasDiscount = mrp && mrp > price;
  const percent = hasDiscount ? discountPercent(price, mrp) : 0;

  return (
    <div className={`nw-price-container ${size}`}>
      <span className="nw-price-current">{formatPrice(price)}</span>
      {hasDiscount && (
        <>
          <span className="nw-price-mrp">{formatPrice(mrp)}</span>
          <span className="nw-price-discount">{percent}% OFF</span>
        </>
      )}
    </div>
  );
}
