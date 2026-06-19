'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiShoppingBag, FiSearch, FiHeart, FiX } from 'react-icons/fi';
import { brand } from '@/data/brand';
import { useCart } from '@/context/CartContext';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const pathname = usePathname();

  // Handle scroll event to add background shadow/opacity on sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      <header className={`nw-header ${scrolled ? 'scrolled' : ''} ${isSearchOpen ? 'search-active' : ''}`}>
        {/* Wrapping Header elements in your custom container class */}
        <div className="container nw-header-container">
          {/* Mobile Menu Trigger */}
          <button
            className="nw-menu-trigger"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <FiMenu size={22} />
          </button>

          {/* Logo */}
          <div className="nw-logo-area">
            <Link href="/" className="nw-logo-link">
              <span className="nw-logo-text">{brand.name}</span>
              <span className="nw-logo-dot">✿</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="nw-desktop-nav" aria-label="Main navigation">
            <ul className="nw-nav-list">
              {brand.navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`nw-nav-link ${isActive ? 'nw-nav-link-active' : ''}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Icons Area */}
          <div className="nw-header-actions">
            <button
              className="nw-action-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label={isSearchOpen ? "Close search bar" : "Open search bar"}
            >
              {isSearchOpen ? <FiX size={20} /> : <FiSearch size={20} />}
            </button>

            <Link href="/shop" className="nw-action-btn" aria-label="Wishlist">
              <FiHeart size={20} />
            </Link>

            <Link href="/cart" className="nw-action-btn nw-cart-btn" aria-label={`Shopping Cart, ${count} items`}>
              <FiShoppingBag size={20} />
              {count > 0 && (
                <span className="nw-cart-badge" aria-hidden="true">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Panel overlay */}
        {isSearchOpen && (
          <div className="nw-search-panel">
            <form onSubmit={handleSearchSubmit} className="nw-search-form">
              <input
                type="search"
                placeholder="Search for Kurtas, Dupattas, Suits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="nw-search-input"
                autoFocus
              />
              <button type="submit" className="nw-search-submit-btn">
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
