import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-amber-50 border-t border-beige-200 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🕯️</div>
              <span className="text-xl font-serif font-semibold text-amber-900">
                Pacific Candle
              </span>
            </div>
            <p className="text-amber-800/70 text-sm leading-relaxed">
              Handcrafted candles to light up every moment. Made with love and natural ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-amber-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-amber-900 font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/orders"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  Returns
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-800/70 hover:text-amber-900 transition-colors text-sm"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-amber-900 font-semibold mb-4">Newsletter</h3>
            <p className="text-amber-800/70 text-sm mb-4">
              Subscribe to get updates on new products and special offers.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg border border-beige-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
              />
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-beige-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-amber-900" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-amber-900" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-amber-900" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-amber-900" />
              </a>
            </div>
            <p className="text-amber-800/60 text-sm">
              © {new Date().getFullYear()} Pacific Candle. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

