'use client';

import Link from 'next/link';
import CartIcon from './CartIcon';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-beige-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="text-3xl">🕯️</div>
            <span className="text-2xl font-serif font-semibold text-amber-900 group-hover:text-amber-800 transition-colors">
              Pacific Candle
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Cart Icon */}
          <CartIcon />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6 text-amber-900"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

