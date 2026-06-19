'use client';

import React from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="nw-hero" aria-label="Welcome banner">
      {/* Using your custom responsive container class */}
      <div className="container nw-hero-container">
        {/* Left copy column */}
        <div className="nw-hero-content">
          <span className="eyebrow">Handcrafted Everyday Grace</span>
          <h1 className="nw-hero-title">
            Everyday grace, <br />
            <span className="cursive-text">embroidered by hand.</span>
          </h1>
          <p className="nw-hero-description">
            Soft white thread, elegant necklines, and breathable fabrics that breathe through summer. 
            Discover lightweight kurta sets and embroidered suits inspired by Odisha's heritage, 
            made for your everyday weekday routine.
          </p>
          <div className="nw-hero-actions">
            <Link href="/category/embroidered-suits" className="nw-btn primary lg">
              Shop the Edit
            </Link>
            <Link href="#odisha" className="nw-btn ghost lg">
              The Odisha Story
            </Link>
          </div>
        </div>

        {/* Right showcase column */}
        <div className="nw-hero-showcase">
          <div className="nw-hero-image-frame">
            {/* Scalloped product showcase */}
            <div className="nw-hero-scalloped-card">
              <span className="nw-hero-card-motif">✿</span>
              <span className="nw-hero-card-label">The Odisha Edit</span>
              <h3 className="nw-hero-card-title">Bomkai-Inspired Suit</h3>
              <p className="nw-hero-card-price">Starting from ₹2,699</p>
              <Link href="/product/bomkai-inspired-suit-set" className="nw-hero-card-link">
                View Details →
              </Link>
            </div>
            
            {/* Gold 17% discount seal */}
            <div className="nw-hero-gold-seal">
              <div className="nw-hero-seal-inner">
                <span className="nw-hero-seal-percent">17%</span>
                <span className="nw-hero-seal-text">OFF</span>
                <span className="nw-hero-seal-code">NAWA17</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
