'use client';

import Image from 'next/image';
import { CartItem as CartItemType } from '@/context/CartContext';
import { Minus, Plus, X } from 'lucide-react';
import Link from 'next/link';

type CartItemProps = {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;

  return (
    <div className="flex items-center space-x-4 p-4 bg-white rounded-lg border border-beige-200 hover:shadow-md transition-shadow">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="flex-shrink-0">
        <div className="w-20 h-20 rounded-lg bg-cream flex items-center justify-center text-2xl">
          🕯️
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-amber-900 hover:text-amber-700 transition-colors mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-amber-800/70 mb-2">{product.scent}</p>
        <p className="text-lg font-bold text-amber-900">
          ${product.price.toFixed(2)}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-12 text-center font-semibold text-amber-900">
          {quantity}
        </span>
        <button
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Total Price */}
      <div className="text-right min-w-[100px]">
        <p className="text-lg font-bold text-amber-900">
          ${(product.price * quantity).toFixed(2)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(product.id)}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
        aria-label="Remove item"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

