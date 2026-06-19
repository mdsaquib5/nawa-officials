'use client';

import React from 'react';

export default function SectionHeader({ title, subtitle, eyebrow, center = true, cursive }) {
  return (
    <div className={`nw-section-header ${center ? 'center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="nw-section-title">
        {title} {cursive && <span className="cursive-text">{cursive}</span>}
      </h2>
      {subtitle && <p className="nw-section-subtitle">{subtitle}</p>}
    </div>
  );
}
