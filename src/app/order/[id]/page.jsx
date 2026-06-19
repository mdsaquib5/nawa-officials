'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { FiCheckCircle, FiPackage, FiTruck, FiMapPin } from 'react-icons/fi';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ui/ProductImage';

export default function OrderConfirmationPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id: orderId } = params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Retrieve order details from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedOrder = localStorage.getItem(`orders:${orderId}`);
      if (storedOrder) {
        try {
          setOrder(JSON.parse(storedOrder));
        } catch (e) {
          console.error("Error parsing order from localStorage", e);
        }
      }
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: 'var(--maroon)' }}>
        <p>Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="nw-order-empty-page">
        <div className="nw-order-empty-content">
          <span className="nw-order-empty-icon">⚠</span>
          <h2 className="nw-order-empty-title">Order Not Found</h2>
          <p className="nw-order-empty-text">We couldn't locate any order history matching this reference.</p>
          <Link href="/shop" className="nw-btn primary md">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const { customer, items, subtotal, shipping, discount, total, placedAt } = order;

  // Generate estimated delivery date (e.g. 5-7 days from placedAt)
  const getDeliveryRange = () => {
    const placedDate = new Date(placedAt);
    const minDelivery = new Date(placedDate);
    minDelivery.setDate(placedDate.getDate() + 5);
    const maxDelivery = new Date(placedDate);
    maxDelivery.setDate(placedDate.getDate() + 7);

    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return `${minDelivery.toLocaleDateString('en-IN', options)} – ${maxDelivery.toLocaleDateString('en-IN', options)}`;
  };

  return (
    <div className="nw-order-page">
      <div className="container nw-order-container">
        {/* Success Banner */}
        <header className="nw-order-success-banner">
          <FiCheckCircle size={56} className="nw-order-success-icon" />
          <h1 className="nw-order-title">Thank you! Your order is placed.</h1>
          <p className="nw-order-id-text">
            Order ID: <strong>{orderId}</strong>
          </p>
          <p className="nw-order-subtext">
            We've received your order and are preparing it with handcrafted care. A confirmation email has been sent to{' '}
            <strong>{customer.email}</strong>.
          </p>
        </header>

        {/* Details Grid */}
        <div className="nw-order-grid-layout">
          {/* Left Column: Shipment & Delivery Info */}
          <div className="nw-order-shipment-details">
            {/* Delivery Estimation Card */}
            <div className="nw-order-card">
              <div className="nw-order-card-header">
                <FiTruck size={20} />
                <h3 className="nw-order-card-title">Estimated Delivery</h3>
              </div>
              <p className="nw-order-delivery-date">{getDeliveryRange()}</p>
              <p className="nw-order-delivery-sub">Hand-embroidered items are packaged in small batches to preserve fabric grace.</p>
            </div>

            {/* Customer Details Card */}
            <div className="nw-order-card">
              <div className="nw-order-card-header">
                <FiMapPin size={20} />
                <h3 className="nw-order-card-title">Delivery Address</h3>
              </div>
              <div className="nw-order-address">
                <p className="nw-order-customer-name">{customer.fullName}</p>
                <p className="nw-order-address-text">{customer.address}</p>
                <p className="nw-order-address-text">
                  {customer.city}, {customer.state} – {customer.pincode}
                </p>
                <p className="nw-order-phone-text">Phone: {customer.phone}</p>
              </div>
            </div>

            {/* Payment Details Card */}
            <div className="nw-order-card">
              <div className="nw-order-card-header">
                <FiPackage size={20} />
                <h3 className="nw-order-card-title">Payment Information</h3>
              </div>
              <p className="nw-order-payment-method-text">
                Method:{' '}
                <strong>
                  {customer.paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'Online Payment (Verified/Demo)'}
                </strong>
              </p>
              <p className="nw-order-payment-status">
                Status: <strong>{customer.paymentMethod === 'cod' ? 'Pending Payment' : 'Paid'}</strong>
              </p>
            </div>
          </div>

          {/* Right Column: Ordered Items & Totals */}
          <aside className="nw-order-summary">
            <h2 className="nw-order-summary-title">Receipt Items</h2>
            <hr className="nw-pdp-divider" />

            {/* Items list */}
            <div className="nw-order-items-list">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="nw-order-item-row">
                  <div className="nw-order-item-image">
                    <ProductImage src={item.image} alt={item.name} width={50} height={65} />
                  </div>
                  <div className="nw-order-item-details">
                    <h4 className="nw-order-item-name">{item.name}</h4>
                    <p className="nw-order-item-meta">
                      Size: {item.size} &bull; Color: {item.color} &bull; Qty: {item.qty}
                    </p>
                  </div>
                  <span className="nw-order-item-price">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="nw-pdp-divider" />

            {/* Summary Totals */}
            <div className="nw-order-totals">
              <div className="nw-order-total-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="nw-order-total-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              {discount > 0 && (
                <div className="nw-order-total-row nw-order-discount-row">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <hr className="nw-pdp-divider" />
              <div className="nw-order-total-row nw-order-grand-total">
                <span>Total Amount Paid</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Continue Action Button */}
        <div className="nw-order-actions">
          <Link href="/shop" className="nw-btn primary lg">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
