'use client';

import React from 'react';
import { brand } from '@/data/brand';

export default function StoryHighlights() {
  return (
    <div className="nw-highlights-wrapper" aria-label="Story highlights">
      {/* Centering the bubble row using your custom container class */}
      <div className="container nw-highlights-container">
        {brand.storyHighlights.map((highlight) => (
          <div key={highlight.id} className="nw-highlights-item">
            <div className="nw-highlights-circle">
              <span className="nw-highlights-icon">{highlight.icon}</span>
            </div>
            <span className="nw-highlights-label">{highlight.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
