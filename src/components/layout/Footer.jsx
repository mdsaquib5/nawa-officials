'use client';

import React from 'react';
import Link from 'next/link';
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';
import { brand } from '@/data/brand';

export default function Footer() {
  return (
    <footer className="nw-footer" role="contentinfo">
      {/* Wrapping Footer layout grid in your custom container */}
      <div className="container nw-footer-container">
        {/* Brand/About Grid Column */}
        <div className="nw-footer-brand-col">
          <Link href="/" className="nw-logo-link">
            <span className="nw-footer-logo-text">{brand.name}</span>
            <span className="nw-footer-logo-dot">✿</span>
          </Link>
          <p className="nw-footer-desc">{brand.description}</p>
          <div className="nw-footer-socials">
            <a
              href={brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="nw-footer-social-btn"
              aria-label="Instagram"
            >
              <FiInstagram size={18} />
            </a>
            <a
              href={brand.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="nw-footer-social-btn"
              aria-label="Facebook"
            >
              <FiFacebook size={18} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nw-footer-social-btn"
              aria-label="Twitter"
            >
              <FiTwitter size={18} />
            </a>
          </div>
        </div>

        {/* Mapped columns from brand.js */}
        {brand.footerColumns.map((col) => (
          <div key={col.title} className="nw-footer-col">
            <h3 className="nw-footer-col-title">{col.title}</h3>
            <ul className="nw-footer-col-list">
              {col.links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="nw-footer-col-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Copyright Banner using container to align contents */}
      <div className="nw-footer-bottom">
        <div className="container nw-footer-bottom-container">
          <p className="nw-footer-copy">
            &copy; {new Date().getFullYear()} {brand.name} Officials. Crafted with love. All rights reserved.
          </p>
          <div className="nw-footer-bottom-links">
            <Link href="/privacy-policy" className="nw-footer-bottom-link">
              Privacy
            </Link>
            <Link href="/return-policy" className="nw-footer-bottom-link">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
