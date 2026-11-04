"use client";

import Link from 'next/link';
import { MainNav } from '@/components/main-nav';
import { ArrowUpRight, ShoppingCart } from 'lucide-react';
import { SHOPIFY_PRODUCT_URL } from '@/app/urls';

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-width header-inner">
        <Link href="/" className="brand" aria-label="Chatzi Shekel home">
          <img src="/images/silver-coin-2.png" alt="" width={44} height={36} />
          <span>Chatzi Shekel<small>מחצית השקל</small></span>
        </Link>
        <div className="header-navigation">
          <MainNav isDark />
          <Link href={SHOPIFY_PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="header-order" aria-label="Order your coin"><span>Order your coin</span><ArrowUpRight size={16} className="hidden lg:block" /><ShoppingCart size={19} className="lg:hidden" /></Link>
        </div>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}
