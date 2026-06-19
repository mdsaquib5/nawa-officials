'use client';

import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products = [] }) {
  return (
    <div className="nw-prod-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
