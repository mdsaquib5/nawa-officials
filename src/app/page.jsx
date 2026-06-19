import React from 'react';
import Hero from '@/components/home/Hero';
import ThreadDivider from '@/components/ui/ThreadDivider';
import StoryHighlights from '@/components/home/StoryHighlights';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import OdishaStory from '@/components/home/OdishaStory';
import RestockBanner from '@/components/home/RestockBanner';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

export default function Home() {
  return (
    <>
      {/* 1. Hero banner */}
      <Hero />

      {/* 2. Thread divider decoration */}
      <ThreadDivider />

      {/* 3. Trust Strip */}
      <section className="nw-trust-strip" aria-label="Brand trust highlights">
        <div className="nw-trust-container">
          <div className="nw-trust-item">
            <span className="nw-trust-icon">📦</span>
            <span className="nw-trust-text">Pan-India Free Shipping over ₹1499</span>
          </div>
          <div className="nw-trust-item">
            <span className="nw-trust-icon">🍃</span>
            <span className="nw-trust-text">Lightweight & Breathable Mulmul</span>
          </div>
          <div className="nw-trust-item">
            <span className="nw-trust-icon">🧵</span>
            <span className="nw-trust-text">Hand-Embroidered by Regional Artisans</span>
          </div>
          <div className="nw-trust-item">
            <span className="nw-trust-icon">✨</span>
            <span className="nw-trust-text">Easy 7-Day Refund Policy</span>
          </div>
        </div>
      </section>

      {/* 4. Instagram story highlights */}
      <StoryHighlights />

      {/* 5. Collections categories list */}
      <CategoryGrid />

      {/* 6. Bestsellers products list */}
      <FeaturedProducts />

      {/* 7. Heritage story */}
      <OdishaStory />

      {/* 8. Restocked product alert */}
      <RestockBanner />

      {/* 9. Patron reviews */}
      <Testimonials />

      {/* 10. Email newsletter subscription form */}
      <Newsletter />
    </>
  );
}