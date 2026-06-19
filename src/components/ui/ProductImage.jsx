'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function ProductImage({
  src,
  alt,
  width = 300,
  height = 400,
  className = '',
  priority = false,
  ...props
}) {
  const [error, setError] = useState(false);

  const isPlaceholder = !src || src.startsWith('/products/') || src === '';

  if (isPlaceholder || error) {
    return (
      <div 
        className={`nw-image-placeholder ${className}`} 
        style={{ aspectRatio: `${width}/${height}` }}
        role="img"
        aria-label={alt || 'Nawa Handcrafted Product Placeholder'}
      >
        <div className="nw-image-placeholder-inner">
          <div className="nw-image-decor-circle"></div>
          <span className="nw-image-motif">✿</span>
          <span className="nw-image-brand">NAWA</span>
          <p className="nw-image-name">{alt || 'Handcrafted Wear'}</p>
          <span className="nw-image-tagline">Odisha Thread Craft</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`nw-image-wrapper ${className}`} 
      style={{ aspectRatio: `${width}/${height}`, position: 'relative' }}
    >
      <Image
        src={src}
        alt={alt || 'Product Image'}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="nw-image-element"
        onError={() => setError(true)}
        priority={priority}
        {...props}
      />
    </div>
  );
}
