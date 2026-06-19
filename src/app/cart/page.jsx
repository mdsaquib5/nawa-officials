'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiTrash2 } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ui/ProductImage';
import QuantityStepper from '@/components/ui/QuantityStepper';
import EmptyState from '@/components/ui/EmptyState';

export default function CartPage() {
  const {
    items,
    subtotal,
    shipping,
    removeItem,
    setQty,
    count
  } = useCart();

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  // Sync applied coupon details on changes or load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedCoupon = localStorage.getItem('nawa_applied_coupon');
      if (storedCoupon && subtotal > 0) {
        setAppliedCoupon(storedCoupon);
        if (storedCoupon === 'NAWA17') {
          setDiscountAmount(Math.round(subtotal * 0.17));
        }
      }
    }
  }, [subtotal]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');

    if (couponCode.toUpperCase() === 'NAWA17') {
      setAppliedCoupon('NAWA17');
      const discount = Math.round(subtotal * 0.17);
      setDiscountAmount(discount);
      if (typeof window !== 'undefined') {
        localStorage.setItem('nawa_applied_coupon', 'NAWA17');
        localStorage.setItem('nawa_coupon_discount', discount.toString());
      }
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try NAWA17!');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setDiscountAmount(0);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('nawa_applied_coupon');
      localStorage.removeItem('nawa_coupon_discount');
    }
  };

  const total = Math.max(0, subtotal + shipping - discountAmount);

  // Free shipping threshold indicator
  const shippingThreshold = 1499;
  const remainingForFreeShipping = shippingThreshold - subtotal;

  if (items.length === 0) {
    return (
      <div className="nw-cart-empty-page">
        <EmptyState
          icon="👜"
          title="Your shopping bag is empty"
          message="Soft white thread, breathable cottons, and daily grace are waiting for you."
          actionLabel="Start Shopping"
          actionHref="/shop"
        />
      </div>
    );
  }

  return (
    <div className="nw-cart-page">
      <header className="nw-cart-header">
        <div className="container nw-cart-header-inner">
          <span className="eyebrow">Checkout Process</span>
          <h1 className="nw-cart-title">Your Shopping Bag</h1>
          <p className="nw-cart-count-text">
            You have <strong>{count}</strong> {count === 1 ? 'item' : 'items'} in your bag.
          </p>
        </div>
      </header>
      {/* Grid Layout wrapped in container class */}
      <div className="container nw-cart-grid-layout">
        {/* Left Side: Items list */}
        <div className="nw-cart-items-list">
          {remainingForFreeShipping > 0 ? (
            <div className="nw-cart-shipping-alert" role="alert">
              <span>🚚</span>
              <span>
                Add <strong>{formatPrice(remainingForFreeShipping)}</strong> more to unlock{' '}
                <strong>FREE Shipping</strong> (Free over {formatPrice(shippingThreshold)}).
              </span>
            </div>
          ) : (
            <div className="nw-cart-shipping-alert nw-cart-shipping-free" role="alert">
              <span>🎉</span>
              <span>Congratulations! You have unlocked <strong>FREE Shipping</strong>.</span>
            </div>
          )}

          <div className="nw-cart-items-header">
            <span>Product Details</span>
            <span className="nw-cart-center-col">Quantity</span>
            <span className="nw-cart-right-col">Total</span>
          </div>

          <div className="nw-cart-items">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="nw-cart-item-row">
                {/* Product brief */}
                <div className="nw-cart-product-brief">
                  <div className="nw-cart-image-col">
                    <ProductImage src={item.image} alt={item.name} width={70} height={90} />
                  </div>
                  <div className="nw-cart-details-col">
                    <h3 className="nw-cart-item-name">
                      <Link href={`/product/${item.slug}`} className="nw-cart-item-link">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="nw-cart-item-meta">
                      Size: <strong>{item.size}</strong> &bull; Color: <strong>{item.color}</strong>
                    </p>
                    <p className="nw-cart-item-price-unit">
                      Unit Price: {formatPrice(item.price)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id, item.size, item.color)}
                      className="nw-cart-remove-btn-mobile"
                      aria-label="Remove item"
                    >
                      <FiTrash2 size={14} /> Remove
                    </button>
                  </div>
                </div>

                {/* Quantity */}
                <div className="nw-cart-quantity-col">
                  <QuantityStepper
                    qty={item.qty}
                    onChange={(newQty) => setQty(item.id, item.size, item.color, newQty)}
                  />
                </div>

                {/* Line Total */}
                <div className="nw-cart-total-col">
                  <span className="nw-cart-line-total-val">
                    {formatPrice(item.price * item.qty)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id, item.size, item.color)}
                    className="nw-cart-remove-btn"
                    aria-label={`Remove ${item.name} from bag`}
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Summary details */}
        <aside className="nw-cart-summary">
          <h2 className="nw-cart-summary-title">Order Summary</h2>
          <hr className="nw-pdp-divider" />

          {/* Subtotal & Shipping */}
          <div className="nw-cart-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="nw-cart-summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
          </div>

          {/* Coupon Display */}
          {appliedCoupon ? (
            <div className="nw-cart-summary-row nw-cart-discount-row">
              <div className="nw-cart-coupon-label">
                <span>Discount ({appliedCoupon})</span>
                <button onClick={handleRemoveCoupon} className="nw-cart-remove-coupon-btn" aria-label="Remove coupon">
                  Remove
                </button>
              </div>
              <span>-{formatPrice(discountAmount)}</span>
            </div>
          ) : null}

          <hr className="nw-pdp-divider" />

          {/* Final Total */}
          <div className="nw-cart-summary-row nw-cart-total-row">
            <span>Total</span>
            <span className="nw-cart-total-val">{formatPrice(total)}</span>
          </div>

          {/* Coupon Form */}
          {!appliedCoupon && (
            <form onSubmit={handleApplyCoupon} className="nw-cart-coupon-form">
              <input
                type="text"
                placeholder="Promo Code (NAWA17)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="nw-cart-coupon-input"
                aria-label="Coupon code input"
              />
              <button type="submit" className="nw-cart-coupon-btn">
                Apply
              </button>
            </form>
          )}
          {couponError && <p className="nw-cart-coupon-error" role="alert">{couponError}</p>}

          {/* Checkout CTA */}
          <Link href="/checkout" className="nw-btn primary lg nw-cart-checkout-btn">
            Proceed to Checkout <span style={{ marginLeft: 8 }}>→</span>
          </Link>

          <Link href="/shop" className="nw-cart-continue-link">
            ← Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
