'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ui/ProductImage';
import Button from '@/components/ui/Button';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    shipping,
    placeOrder
  } = useCart();

  // Form fields
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Interactive state
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  // Hydrate coupon discount on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedDiscount = localStorage.getItem('nawa_coupon_discount');
      const savedCoupon = localStorage.getItem('nawa_applied_coupon');
      if (savedDiscount) setDiscountAmount(Number(savedDiscount));
      if (savedCoupon) setCouponCode(savedCoupon);
    }
  }, []);

  const total = Math.max(0, subtotal + shipping - discountAmount);

  // Simple validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!email || !email.includes('@')) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }
    if (!phone || phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!address.trim()) {
      newErrors.address = 'Street address is required.';
    }
    if (!city.trim()) {
      newErrors.city = 'City name is required.';
    }
    if (!state.trim()) {
      newErrors.state = 'State name is required.';
    }
    if (!pincode || pincode.replace(/\D/g, '').length !== 6) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulate 800ms API validation delay
    setTimeout(() => {
      const customer = {
        email,
        fullName,
        phone,
        address,
        city,
        state,
        pincode,
        paymentMethod
      };

      // Call placeOrder to dispatch reducer action (which clears cart and generates ID)
      const orderId = `NAWA-${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`;
      const orderDetails = {
        id: orderId,
        items,
        subtotal,
        shipping,
        discount: discountAmount,
        couponCode,
        total,
        customer,
        placedAt: new Date().toISOString()
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem(`orders:${orderId}`, JSON.stringify(orderDetails));
        localStorage.setItem('orders:lastOrder', JSON.stringify(orderDetails));
        // clear coupon persistence
        localStorage.removeItem('nawa_applied_coupon');
        localStorage.removeItem('nawa_coupon_discount');
      }

      placeOrder(customer, subtotal, shipping, discountAmount, couponCode, total);
      setIsProcessing(false);
      
      // Clean redirect to confirmation page
      router.push(`/order/${orderId}`);
    }, 900);
  };

  if (items.length === 0) {
    return (
      <div className="nw-check-empty-page">
        <p className="nw-check-empty-text">You cannot checkout with an empty bag.</p>
        <Link href="/shop" className="nw-btn primary md">
          Shop Designs
        </Link>
      </div>
    );
  }

  return (
    <div className="nw-check-page">
      {/* Centered Checkout Header */}
      <header className="nw-check-header">
        <div className="nw-check-header-inner">
          <Link href="/" className="nw-check-logo">
            Nawa<span className="nw-check-logo-dot">✿</span>
          </Link>
          <h1 className="nw-check-title">Secure Checkout</h1>
        </div>
      </header>

      <div className="container nw-check-grid-layout">
        {/* Left Column: Form Details */}
        <form onSubmit={handlePlaceOrder} className="nw-check-form">
          {/* Contact Details */}
          <section className="nw-check-form-section" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="nw-check-section-title">1. Contact Information</h2>
            <div className="nw-check-input-group">
              <label htmlFor="email" className="nw-check-label">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`nw-check-input ${errors.email ? 'error' : ''}`}
              />
              {errors.email && <span className="nw-check-error-text">{errors.email}</span>}
            </div>
            <div className="nw-check-input-group">
              <label htmlFor="phone" className="nw-check-label">Mobile Number</label>
              <input
                type="tel"
                id="phone"
                placeholder="10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`nw-check-input ${errors.phone ? 'error' : ''}`}
              />
              {errors.phone && <span className="nw-check-error-text">{errors.phone}</span>}
            </div>
          </section>

          {/* Shipping Address */}
          <section className="nw-check-form-section" aria-labelledby="shipping-heading">
            <h2 id="shipping-heading" className="nw-check-section-title">2. Delivery Address</h2>
            <div className="nw-check-input-group">
              <label htmlFor="fullName" className="nw-check-label">Receiver's Full Name</label>
              <input
                type="text"
                id="fullName"
                placeholder="Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`nw-check-input ${errors.fullName ? 'error' : ''}`}
              />
              {errors.fullName && <span className="nw-check-error-text">{errors.fullName}</span>}
            </div>
            <div className="nw-check-input-group">
              <label htmlFor="address" className="nw-check-label">Flat / House No. & Street Address</label>
              <input
                type="text"
                id="address"
                placeholder="Apartment, building, street details"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`nw-check-input ${errors.address ? 'error' : ''}`}
              />
              {errors.address && <span className="nw-check-error-text">{errors.address}</span>}
            </div>
            
            <div className="nw-check-fields-grid">
              <div className="nw-check-input-group">
                <label htmlFor="city" className="nw-check-label">City</label>
                <input
                  type="text"
                  id="city"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={`nw-check-input ${errors.city ? 'error' : ''}`}
                />
                {errors.city && <span className="nw-check-error-text">{errors.city}</span>}
              </div>

              <div className="nw-check-input-group">
                <label htmlFor="state" className="nw-check-label">State</label>
                <input
                  type="text"
                  id="state"
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className={`nw-check-input ${errors.state ? 'error' : ''}`}
                />
                {errors.state && <span className="nw-check-error-text">{errors.state}</span>}
              </div>
            </div>

            <div className="nw-check-input-group" style={{ maxWidth: '50%' }}>
              <label htmlFor="pincode" className="nw-check-label">Pincode</label>
              <input
                type="text"
                id="pincode"
                placeholder="6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className={`nw-check-input ${errors.pincode ? 'error' : ''}`}
              />
              {errors.pincode && <span className="nw-check-error-text">{errors.pincode}</span>}
            </div>
          </section>

          {/* Payment Method */}
          <section className="nw-check-form-section" aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="nw-check-section-title">3. Payment Mode</h2>
            <div className="nw-check-payment-methods">
              <label className={`nw-check-payment-label ${paymentMethod === 'cod' ? 'nw-check-payment-label-active' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="nw-check-radio"
                />
                <div>
                  <p className="nw-check-payment-name">Cash on Delivery (COD)</p>
                  <p className="nw-check-payment-subtext">Pay with cash upon package arrival.</p>
                </div>
              </label>

              <label className={`nw-check-payment-label ${paymentMethod === 'online' ? 'nw-check-payment-label-active' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === 'online'}
                  onChange={() => setPaymentMethod('online')}
                  className="nw-check-radio"
                />
                <div>
                  <p className="nw-check-payment-name">Pay Online (Simulated Gateways)</p>
                  <p className="nw-check-payment-subtext">Credit/Debit cards, UPI, or wallets (mock payment test).</p>
                </div>
              </label>
            </div>
          </section>

          <Button
            type="submit"
            variant="primary"
            disabled={isProcessing}
            className="nw-check-submit-btn"
          >
            {isProcessing ? 'Processing Order...' : `Place Order • ${formatPrice(total)}`}
          </Button>

          <Link href="/cart" className="nw-check-back-link">
            ← Back to Shopping Bag
          </Link>
        </form>

        {/* Right Column: Sticky Order Summary */}
        <aside className="nw-check-summary">
          <div className="nw-check-summary-inner">
            <h2 className="nw-check-summary-title">Your Order</h2>
            <hr className="nw-pdp-divider" />

            {/* Cart Items list */}
            <div className="nw-check-items-list">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="nw-check-item-row">
                  <div className="nw-check-item-image">
                    <ProductImage src={item.image} alt={item.name} width={50} height={65} />
                  </div>
                  <div className="nw-check-item-details">
                    <h4 className="nw-check-item-name">{item.name}</h4>
                    <p className="nw-check-item-meta">
                      {item.size} / {item.color} &bull; Qty: {item.qty}
                    </p>
                  </div>
                  <span className="nw-check-item-price">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="nw-pdp-divider" />

            {/* Totals */}
            <div className="nw-check-totals">
              <div className="nw-check-total-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="nw-check-total-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="nw-check-total-row nw-check-discount-val">
                  <span>Discount ({couponCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <hr className="nw-pdp-divider" />
              <div className="nw-check-total-row nw-check-grand-total">
                <span>Total Amount</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
