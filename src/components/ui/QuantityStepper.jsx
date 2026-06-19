'use client';

import React from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';

export default function QuantityStepper({ qty, onChange, min = 1, max = 99 }) {
  const handleDecrement = () => {
    if (qty > min) onChange(qty - 1);
  };

  const handleIncrement = () => {
    if (qty < max) onChange(qty + 1);
  };

  return (
    <div className="nw-stepper">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={qty <= min}
        className="nw-stepper-btn"
        aria-label="Decrease quantity"
      >
        <FiMinus size={14} />
      </button>
      <span className="nw-stepper-qty" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={qty >= max}
        className="nw-stepper-btn"
        aria-label="Increase quantity"
      >
        <FiPlus size={14} />
      </button>
    </div>
  );
}
