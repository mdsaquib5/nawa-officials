'use client';

import React from 'react';
import Link from 'next/link';

export default function RestockBanner() {
  return (
    <section className="nw-restock-section" aria-label="Restock announcement">
      {/* Centering restock panel content using your custom container class */}
      <div className="container">
        <div className="nw-restock-card">
          <div className="nw-restock-inner">
            {/* Left side: details */}
            <div className="nw-restock-details">
              <span className="nw-restock-tag">Back In Stock</span>
              <h2 className="nw-restock-title">Red Embroidery Salwar Suit</h2>
              <p className="nw-restock-subtext">
                Our bestselling red salwar suit is back in stock. Same gorgeous deep-maroon tone 
                and premium hand-embroidered white thread patterns. Breathable, elegant, and perfect 
                for your daily graceful looks.
              </p>
              <Link href="/product/red-embroidery-salwar-suit" className="nw-btn primary md">
                Shop the Restock
              </Link>
            </div>

            {/* Right side: visual / badge */}
            <div className="nw-restock-visual">
              <div className="nw-restock-seal-badge">
                <span className="nw-restock-seal-stars">★★★★★</span>
                <span className="nw-restock-seal-text">BESTSELLER</span>
                <span className="nw-restock-seal-motif">✿</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
