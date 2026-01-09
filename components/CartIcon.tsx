'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';

export default function CartIcon() {
  const [cartItemCount, setCartItemCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Only access localStorage and useCart after mounting (client-side)
    const updateCount = () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const cart = JSON.parse(savedCart);
          const count = cart.reduce((total: number, item: any) => total + (item.quantity || 0), 0);
          setCartItemCount(count);
        }
      } catch (error) {
        console.error('Error reading cart:', error);
      }
    };

    updateCount();

    // Listen for storage changes (cart updates)
    window.addEventListener('storage', updateCount);
    // Also check periodically (for same-tab updates)
    const interval = setInterval(updateCount, 500);
    
    return () => {
      window.removeEventListener('storage', updateCount);
      clearInterval(interval);
    };
  }, []);

  return (
    <Link
      href="/cart"
      className="relative flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 hover:bg-amber-200 transition-colors group"
    >
      <ShoppingCart className="w-6 h-6 text-amber-900 group-hover:text-amber-800" />
      {mounted && cartItemCount > 0 && (
        <span className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 bg-amber-600 text-white text-xs font-bold rounded-full">
          {cartItemCount > 99 ? '99+' : cartItemCount}
        </span>
      )}
    </Link>
  );
}

