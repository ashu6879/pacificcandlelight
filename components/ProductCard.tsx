'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-beige-200">
      <Link href={`/products/${product.slug}`}>
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-cream">
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🕯️
          </div>
          {product.originalPrice && (
            <div className="absolute top-3 right-3 bg-amber-600 text-white px-2 py-1 rounded text-xs font-semibold">
              Sale
            </div>
          )}
          {product.bestSeller && (
            <div className="absolute top-3 left-3 bg-amber-700 text-white px-2 py-1 rounded text-xs font-semibold">
              Best Seller
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-2">
            <span className="text-xs text-amber-700 font-medium uppercase tracking-wide">
              {product.occasion}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-amber-900 mb-2 group-hover:text-amber-700 transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-amber-800/70 mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-amber-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-amber-800/50 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-xs text-amber-800/60">
              {product.burnTime}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2 font-medium text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </Link>
    </div>
  );
}

