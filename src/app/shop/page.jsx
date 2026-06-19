'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import ProductGrid from '@/components/product/ProductGrid';
import EmptyState from '@/components/ui/EmptyState';

function ShopContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  // Get all products
  const rawProducts = products;

  // States for filter and sort
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(3500);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured'); // featured | price-asc | price-desc | rating

  // Extract all available colors/sizes across the catalog for filters
  const availableSizes = useMemo(() => {
    const sizes = new Set(['All']);
    rawProducts.forEach(p => p.sizes.forEach(s => sizes.add(s)));
    return Array.from(sizes);
  }, [rawProducts]);

  const availableColors = useMemo(() => {
    const colors = new Set(['All']);
    rawProducts.forEach(p => {
      p.colors.forEach(c => {
        if (c === '#FFFAF6') colors.add('Cream');
        else if (c === '#E7C7CB') colors.add('Pink');
        else if (c === '#6E2B33') colors.add('Maroon/Red');
        else if (c === '#C2933F') colors.add('Mustard Gold');
        else if (c === '#2E2226') colors.add('Black/Charcoal');
        else colors.add('Other');
      });
    });
    return Array.from(colors);
  }, [rawProducts]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...rawProducts];

    // Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.shortDescription.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
      );
    }

    // Filter by Size
    if (selectedSize !== 'All') {
      result = result.filter(p => p.sizes.includes(selectedSize));
    }

    // Filter by Color Group
    if (selectedColor !== 'All') {
      result = result.filter(p => {
        return p.colors.some(c => {
          if (selectedColor === 'Cream' && c === '#FFFAF6') return true;
          if (selectedColor === 'Pink' && c === '#E7C7CB') return true;
          if (selectedColor === 'Maroon/Red' && c === '#6E2B33') return true;
          if (selectedColor === 'Mustard Gold' && c === '#C2933F') return true;
          if (selectedColor === 'Black/Charcoal' && c === '#2E2226') return true;
          if (selectedColor === 'Other' && !['#FFFAF6', '#E7C7CB', '#6E2B33', '#C2933F', '#2E2226'].includes(c)) return true;
          return false;
        });
      });
    }

    // Filter by Price
    result = result.filter(p => p.price <= maxPrice);

    // Filter by Stock
    if (onlyInStock) {
      result = result.filter(p => p.inStock);
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => {
        const aVal = (a.isNew ? 2 : 0) + (a.badges.includes('bestseller') ? 3 : 0);
        const bVal = (b.isNew ? 2 : 0) + (b.badges.includes('bestseller') ? 3 : 0);
        return bVal - aVal;
      });
    }

    return result;
  }, [rawProducts, searchQuery, selectedSize, selectedColor, maxPrice, onlyInStock, sortBy]);

  const handleResetFilters = () => {
    setSelectedSize('All');
    setSelectedColor('All');
    setMaxPrice(3500);
    setOnlyInStock(false);
    setSortBy('featured');
  };

  return (
    <div className="nw-list-page">
      {/* Shop Header */}
      <header className="nw-list-header">
        <div className="container nw-list-header-inner">
          <span className="eyebrow">The Nawa Catalog</span>
          <h1 className="nw-list-title">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Shop All Designs'}
          </h1>
          <p className="nw-list-blurb">
            {searchQuery 
              ? `Found ${filteredProducts.length} matching pieces in our collection.`
              : 'Browse our complete suite of everyday wear and special heritage editions.'
            }
          </p>
        </div>
      </header>

      {/* Grid Layout wrapped in container class */}
      <div className="container nw-list-grid-layout">
        {/* Filters Sidebar */}
        <aside className="nw-list-sidebar">
          <div className="nw-list-sidebar-header">
            <h2 className="nw-list-sidebar-title">Filters</h2>
            <button onClick={handleResetFilters} className="nw-list-reset-btn">
              Reset All
            </button>
          </div>

          {/* Size Filter */}
          <div className="nw-list-filter-group">
            <h3 className="nw-list-filter-title">Size</h3>
            <div className="nw-list-sizes-grid">
              {availableSizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`nw-list-filter-btn ${selectedSize === size ? 'nw-list-filter-btn-active' : ''}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Group Filter */}
          <div className="nw-list-filter-group">
            <h3 className="nw-list-filter-title">Color</h3>
            <div className="nw-list-colors-list">
              {availableColors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`nw-list-color-row ${selectedColor === color ? 'nw-list-color-row-active' : ''}`}
                >
                  <span
                    className="nw-list-color-dot"
                    style={{
                      backgroundColor:
                        color === 'Cream' ? '#FFFAF6' :
                        color === 'Pink' ? '#E7C7CB' :
                        color === 'Maroon/Red' ? '#6E2B33' :
                        color === 'Mustard Gold' ? '#C2933F' :
                        color === 'Black/Charcoal' ? '#2E2226' :
                        color === 'All' ? 'transparent' : '#eee',
                      border: color === 'All' || color === 'Cream' ? '1px solid var(--line)' : 'none'
                    }}
                  />
                  <span className="nw-list-color-name">{color}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="nw-list-filter-group">
            <div className="nw-list-price-row">
              <h3 className="nw-list-filter-title">Max Price</h3>
              <span className="nw-list-price-val">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="700"
              max="3500"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="nw-list-range-input"
            />
            <div className="nw-list-range-labels">
              <span>₹700</span>
              <span>₹3,500</span>
            </div>
          </div>

          {/* Stock Filter */}
          <div className="nw-list-filter-group">
            <label className="nw-list-checkbox-label">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="nw-list-checkbox"
              />
              <span className="nw-list-checkbox-text">In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Products Area */}
        <main className="nw-list-main">
          {/* Controls Bar */}
          <div className="nw-list-controls">
            <p className="nw-list-count-text">
              Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            
            <div className="nw-list-sort">
              <label htmlFor="sort-select" className="nw-list-sort-label">Sort By:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="nw-list-sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="nw-list-empty-container">
              <EmptyState
                title="No designs match your filters"
                message="Try adjusting your search keywords, size filters, or maximum price bounds."
                actionLabel="Clear Filters"
                actionHref="#"
              />
              <button onClick={handleResetFilters} className="nw-list-clear-btn">
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: 'var(--maroon)' }}>
        <p>Loading catalog items...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
