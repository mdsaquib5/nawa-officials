'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiX, FiInstagram, FiFacebook } from 'react-icons/fi';
import { brand } from '@/data/brand';

export default function MobileMenu({ isOpen, onClose }) {
  const pathname = usePathname();

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="nw-mobile-overlay" onClick={onClose}>
      <div className="nw-mobile-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="nw-mobile-header">
          <Link href="/" className="nw-logo-link" onClick={onClose}>
            <span className="nw-logo-text">{brand.name}</span>
            <span className="nw-logo-dot">✿</span>
          </Link>
          <button onClick={onClose} className="nw-mobile-close-btn" aria-label="Close menu">
            <FiX size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="nw-mobile-nav" aria-label="Mobile navigation">
          <ul className="nw-mobile-nav-list">
            {brand.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`nw-mobile-nav-link ${isActive ? 'nw-mobile-nav-link-active' : ''}`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Area with Socials */}
        <div className="nw-mobile-footer">
          <p className="nw-mobile-tagline">{brand.tagline}</p>
          <div className="nw-mobile-socials">
            <a
              href={brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="nw-mobile-social-link"
              aria-label="Instagram"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href={brand.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="nw-mobile-social-link"
              aria-label="Facebook"
            >
              <FiFacebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
