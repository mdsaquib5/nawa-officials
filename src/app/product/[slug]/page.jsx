'use client';

import React, { useState, useMemo, use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { FiStar, FiChevronDown, FiChevronUp, FiCheck } from 'react-icons/fi';
import { getProductBySlug, getRelated } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ProductImage from '@/components/ui/ProductImage';
import Price from '@/components/ui/Price';
import Button from '@/components/ui/Button';
import QuantityStepper from '@/components/ui/QuantityStepper';
import ProductGrid from '@/components/product/ProductGrid';

export default function ProductDetailsPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { slug } = params;
  const router = useRouter();
  const { addItem } = useCart();

  // Find product details
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const {
    id,
    name,
    price,
    mrp,
    rating,
    reviewsCount,
    colors,
    sizes,
    fabric,
    shortDescription,
    description,
    details,
    images
  } = product;

  // Selected values
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Accordion state
  const [accordionOpen, setAccordionOpen] = useState({
    details: true,
    shipping: false,
    care: false
  });

  // Related products
  const relatedProducts = useMemo(() => getRelated(product), [product]);

  // Convert color hexes to readable labels for UI selection
  const getColorName = (hex) => {
    if (hex === '#FFFAF6') return 'Natural Cream';
    if (hex === '#E7C7CB') return 'Blush Pink';
    if (hex === '#6E2B33') return 'Deep Maroon';
    if (hex === '#2E2226') return 'Charcoal Black';
    if (hex === '#C2933F') return 'Mustard Gold';
    return 'Artisan Color';
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    const cartItem = {
      id,
      slug,
      name,
      price,
      image: images[0] || '',
      size: selectedSize,
      color: getColorName(selectedColor),
      qty: quantity
    };

    addItem(cartItem);

    // Display temporary success toast message
    setToastMessage('Item added to your bag!');
    setTimeout(() => {
      setToastMessage('');
    }, 2500);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    const cartItem = {
      id,
      slug,
      name,
      price,
      image: images[0] || '',
      size: selectedSize,
      color: getColorName(selectedColor),
      qty: quantity
    };

    addItem(cartItem);
    router.push('/cart');
  };

  const toggleAccordion = (key) => {
    setAccordionOpen(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <article className="nw-pdp-page">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast" role="alert">
            <FiCheck size={18} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Wrapping Product Detail columns in your custom container */}
      <div className="container nw-pdp-columns">
        {/* Left Side: Images Gallery */}
        <section className="nw-pdp-gallery" aria-label="Product images">
          <div className="nw-pdp-main-image">
            <ProductImage
              src={images[activeImageIndex] || ''}
              alt={name}
              width={500}
              height={640}
              priority
            />
          </div>

          {/* Gallery Thumbnails */}
          {images.length > 1 && (
            <div className="nw-pdp-thumbnails">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`nw-pdp-thumb-btn ${activeImageIndex === idx ? 'nw-pdp-thumb-btn-active' : ''}`}
                  aria-label={`View product image ${idx + 1}`}
                >
                  <ProductImage src={img} alt={`${name} thumb ${idx}`} width={80} height={100} />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Right Side: Information & Selectors */}
        <section className="nw-pdp-info" aria-label="Product configurations">
          <span className="eyebrow">{fabric}</span>
          <h1 className="nw-pdp-title">{name}</h1>

          {/* Ratings & Price */}
          <div className="nw-pdp-meta-row">
            <Price price={price} mrp={mrp} size="lg" />
            {rating && (
              <div className="nw-pdp-rating-box">
                <FiStar size={14} className="nw-pdp-star-icon" />
                <span className="nw-pdp-rating-val">{rating}</span>
                <span className="nw-pdp-reviews-count">({reviewsCount} reviews)</span>
              </div>
            )}
          </div>

          <p className="nw-pdp-short-desc">{shortDescription}</p>

          <hr className="nw-pdp-divider" />

          {/* Color Selector */}
          {colors && colors.length > 0 && (
            <div className="nw-pdp-selector-group">
              <div className="nw-pdp-selector-header">
                <span className="nw-pdp-selector-label">Color:</span>
                <span className="nw-pdp-selector-value">{getColorName(selectedColor)}</span>
              </div>
              <div className="nw-pdp-colors-grid">
                {colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`nw-pdp-color-swatch ${selectedColor === c ? 'nw-pdp-color-swatch-active' : ''}`}
                    style={{ backgroundColor: c }}
                    aria-label={`Select color ${getColorName(c)}`}
                  >
                    {selectedColor === c && <FiCheck className="nw-pdp-check-icon" style={{ color: c === '#FFFAF6' ? 'var(--maroon)' : 'white' }} />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {sizes && sizes.length > 0 && (
            <div className="nw-pdp-selector-group">
              <div className="nw-pdp-selector-header">
                <span className="nw-pdp-selector-label">Size:</span>
                <span className="nw-pdp-selector-value">{selectedSize || 'Choose size'}</span>
              </div>
              <div className="nw-pdp-sizes-grid">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSelectedSize(s);
                      setSizeError(false);
                    }}
                    className={`nw-pdp-size-btn ${selectedSize === s ? 'nw-pdp-size-btn-active' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="nw-pdp-error-text" role="alert">
                  ⚠ Please select a size before adding to bag.
                </p>
              )}
            </div>
          )}

          {/* Quantity Selector */}
          <div className="nw-pdp-selector-group">
            <span className="nw-pdp-selector-label">Quantity:</span>
            <div className="nw-pdp-qty-stepper-row">
              <QuantityStepper qty={quantity} onChange={setQuantity} />
            </div>
          </div>

          {/* Buy Buttons */}
          <div className="nw-pdp-buy-buttons">
            <Button onClick={handleAddToCart} variant="primary" className="nw-pdp-action-btn">
              Add to Bag
            </Button>
            <Button onClick={handleBuyNow} variant="secondary" className="nw-pdp-action-btn">
              Buy It Now
            </Button>
          </div>

          <hr className="nw-pdp-divider" />

          {/* Accordion list */}
          <div className="nw-pdp-accordions">
            {/* Description / Details */}
            <div className="nw-pdp-accordion">
              <button
                onClick={() => toggleAccordion('details')}
                className="nw-pdp-accordion-header"
                aria-expanded={accordionOpen.details}
              >
                <span>Product Description & Details</span>
                {accordionOpen.details ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {accordionOpen.details && (
                <div className="nw-pdp-accordion-content">
                  <p>{description}</p>
                  <ul className="nw-pdp-details-list">
                    {details.map((d, idx) => (
                      <li key={idx}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Fabric & Care */}
            <div className="nw-pdp-accordion">
              <button
                onClick={() => toggleAccordion('care')}
                className="nw-pdp-accordion-header"
                aria-expanded={accordionOpen.care}
              >
                <span>Fabric & Care Instructions</span>
                {accordionOpen.care ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {accordionOpen.care && (
                <div className="nw-pdp-accordion-content">
                  <p><strong>Fabric:</strong> {fabric}</p>
                  <p>We recommend a separate liquid hand-wash in cold water for the first few washes to preserve the artisan thread-craft. Do not soak, wring or bleach. Dry in shade.</p>
                </div>
              )}
            </div>

            {/* Shipping & Returns */}
            <div className="nw-pdp-accordion">
              <button
                onClick={() => toggleAccordion('shipping')}
                className="nw-pdp-accordion-header"
                aria-expanded={accordionOpen.shipping}
              >
                <span>Free Shipping & Returns Info</span>
                {accordionOpen.shipping ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {accordionOpen.shipping && (
                <div className="nw-pdp-accordion-content">
                  <p><strong>Free shipping:</strong> Applicable on all orders across India above ₹1,499. Standard shipping is ₹79 for smaller orders.</p>
                  <p><strong>Returns Policy:</strong> We offer a hassle-free 7-day refund policy. If the fit or feel isn't perfect, return the item unwashed and tagged for a full refund.</p>
                </div>
              )}
            </div>
          </div>

          {/* Trust Row strip */}
          <div className="nw-pdp-trust-row">
            <div className="nw-pdp-trust-item">
              <span>🍃</span>
              <span>100% Breathable</span>
            </div>
            <div className="nw-pdp-trust-item">
              <span>🧵</span>
              <span>Handcrafted Detail</span>
            </div>
            <div className="nw-pdp-trust-item">
              <span>✨</span>
              <span>Artisan Heritage</span>
            </div>
          </div>
        </section>
      </div>

      {/* Related Products Section wrapped in container */}
      {relatedProducts.length > 0 && (
        <section className="nw-pdp-related" aria-labelledby="related-title">
          <div className="container">
            <div className="nw-pdp-related-header">
              <span className="eyebrow">Pair it with</span>
              <h2 id="related-title" className="nw-pdp-related-title">You May Also Like</h2>
            </div>
            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      )}
    </article>
  );
}
