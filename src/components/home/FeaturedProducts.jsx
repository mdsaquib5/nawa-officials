'use client';

import React from 'react';
import { getFeatured } from '@/data/products';
import SectionHeader from '@/components/ui/SectionHeader';
import ProductGrid from '@/components/product/ProductGrid';

export default function FeaturedProducts() {
  const featured = getFeatured();

  return (
    <section className="nw-cat-section" aria-label="Featured Products">
      {/* Centering the products list using your custom container class */}
      <div className="container">
        <SectionHeader
          title="Discover our"
          cursive="Best Sellers"
          subtitle="Explore the daily wear edit, featuring handloom styles with subtle embroidery."
          eyebrow="Signature drops"
        />
        <div>
          <ProductGrid products={featured} />
        </div>
      </div>
    </section>
  );
}
