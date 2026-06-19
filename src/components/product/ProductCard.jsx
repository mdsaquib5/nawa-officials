'use client';

import React from 'react';
import Link from 'next/link';
import { FiStar } from 'react-icons/fi';
import ProductImage from '@/components/ui/ProductImage';
import Price from '@/components/ui/Price';
import Badge from '@/components/ui/Badge';

export default function ProductCard({ product }) {
  const { slug, name, price, mrp, badges, rating, reviewsCount, images } = product;
  const primaryBadge = badges && badges.length > 0 ? badges[0] : null;

  return (
    <div className="nw-prod-card">
      <Link href={`/product/${slug}`} className="nw-prod-image-link">
        <div className="nw-prod-image-container">
          {primaryBadge && (
            <div className="nw-prod-badge-wrapper">
              <Badge type={primaryBadge} />
            </div>
          )}
          <ProductImage src={images && images[0]} alt={name} width={300} height={400} />
        </div>
      </Link>

      <div className="nw-prod-info">
        {/* Rating Row */}
        <div className="nw-prod-rating-row">
          <span className="nw-prod-category-name">{product.fabric}</span>
          {rating && (
            <div className="nw-prod-rating">
              <FiStar size={12} className="nw-prod-star-icon" />
              <span>{rating}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="nw-prod-name">
          <Link href={`/product/${slug}`} className="nw-prod-title-link">
            {name}
          </Link>
        </h3>

        {/* Price & Action Row */}
        <div className="nw-prod-footer-row">
          <Price price={price} mrp={mrp} size="sm" />
          <Link href={`/product/${slug}`} className="nw-prod-view-link">
            View →
          </Link>
        </div>
      </div>
    </div>
  );
}
