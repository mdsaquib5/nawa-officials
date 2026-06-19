'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

export function ConditionalHeader() {
  const pathname = usePathname();
  
  // Hide full navigation header on checkout page to reduce checkout friction
  if (pathname === '/checkout') {
    return null;
  }
  return <Header />;
}

export function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on checkout page
  if (pathname === '/checkout') {
    return null;
  }
  return <Footer />;
}
