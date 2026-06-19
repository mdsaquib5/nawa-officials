'use client';

import React from 'react';
import { brand } from '@/data/brand';

export default function OdishaStory() {
  const { heading, subheading, paragraphs } = brand.odishaStory;

  return (
    <section id="odisha" className="nw-odisha-section" aria-label="Our heritage story">
      {/* Centering the narrative grid using your custom container class */}
      <div className="container nw-odisha-container">
        {/* Left Side: Copy */}
        <div className="nw-odisha-content">
          <span className="nw-odisha-eyebrow">The Craft Story</span>
          <h2 className="nw-odisha-heading">{heading}</h2>
          <p className="nw-odisha-subheading">{subheading}</p>
          <div className="nw-odisha-text-block">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="nw-odisha-paragraph">{p}</p>
            ))}
          </div>
        </div>

        {/* Right Side: Rotating Wheel SVG & Motifs */}
        <div className="nw-odisha-visuals">
          <div className="nw-odisha-chakra-wrapper">
            <svg
              className="nw-odisha-chakra"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2" />
              <circle cx="50" cy="50" r="4" fill="currentColor" />
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8;
                return (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + 38 * Math.cos((angle * Math.PI) / 180)}
                    y2={50 + 38 * Math.sin((angle * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                );
              })}
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8 + 22.5;
                return (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + 28 * Math.cos((angle * Math.PI) / 180)}
                    y2={50 + 28 * Math.sin((angle * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="1 2"
                  />
                );
              })}
            </svg>
            <div className="nw-odisha-center-motif">✿</div>
          </div>
          <div className="nw-odisha-floating-motif" aria-hidden="true">🐚</div>
        </div>
      </div>
    </section>
  );
}
