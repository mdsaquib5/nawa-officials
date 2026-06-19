'use client';

import React from 'react';
import { brand } from '@/data/brand';

export default function AnnouncementBar() {
  const { text, coupon } = brand.announcement;
  
  return (
    <div className="nw-announcement-bar" role="complementary" aria-label="Promo announcement">
      <p className="nw-announcement-text">
        {text} <span className="nw-announcement-coupon">{coupon}</span>
      </p>
    </div>
  );
}
