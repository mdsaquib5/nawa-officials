import React from "react";
import { outfit, sacramento, cinzel, khand } from "../fonts/font";
import "./globals.css";
import "./layout.css";
import "./responsive.css";
import { ConditionalHeader, ConditionalFooter } from "@/components/layout/ConditionalLayout";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import TopButton from "@/components/layout/TopButton";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Nawa – Hand-embroidered everyday grace | Luxury Women's Ethnic Wear",
  description: "Accessible-premium women's hand-embroidered ethnic-wear rooted in Odisha's thread-craft heritage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" style={{ scrollBehavior: 'smooth' }}>
      <body className={`${outfit.variable} ${sacramento.variable} ${cinzel.variable} ${khand.variable} ${outfit.className}`}>
        <CartProvider>
          <AnnouncementBar />
          <ConditionalHeader />
          <main id="main-content" style={{ minHeight: '60vh' }}>
            {children}
          </main>
          <ConditionalFooter />
          <TopButton />
        </CartProvider>
      </body>
    </html>
  );
}