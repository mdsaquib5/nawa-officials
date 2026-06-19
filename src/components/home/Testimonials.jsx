'use client';

import React from 'react';
import { brand } from '@/data/brand';
import SectionHeader from '@/components/ui/SectionHeader';

export default function Testimonials() {
  return (
    <section className="nw-testi-section" aria-label="Customer reviews">
      {/* Centering review cards using your custom container class */}
      <div className="container">
        <SectionHeader
          title="Loved by our"
          cursive="Patrons"
          subtitle="Read what modern Indian women say about Nawa's fit, fabric, and everyday comfort."
          eyebrow="Reviews"
        />

        <div className="nw-testi-grid">
          {brand.testimonials.map((t) => (
            <div key={t.id} className="nw-testi-card">
              <div className="nw-testi-stars">★★★★★</div>
              <p className="nw-testi-quote">“{t.quote}”</p>
              <div className="nw-testi-footer">
                <span className="nw-testi-name">{t.name}</span>
                <span className="nw-testi-location">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
