'use client';

import React from 'react';
import Link from 'next/link';
import { categories } from '@/data/categories';
import SectionHeader from '@/components/ui/SectionHeader';

export default function CategoryGrid() {
  return (
    <section className="nw-cat-section" aria-label="Collections">
      {/* Centering category cards using your custom container class */}
      <div className="container">
        <SectionHeader
          title="Browse our"
          cursive="Collections"
          subtitle="Explore breathable kurta sets, embroidered suits, and dupattas crafted for daily elegance."
          eyebrow="Curated Styles"
        />
        
        <div className="nw-cat-grid">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="nw-cat-card"
            >
              <div className="nw-cat-card-inner">
                <span className="nw-cat-decor">✿</span>
                <h3 className="nw-cat-title">{category.name}</h3>
                <p className="nw-cat-blurb">{category.blurb}</p>
                <span className="nw-cat-cta">Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
