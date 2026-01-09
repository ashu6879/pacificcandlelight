'use client';

import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

type AddToCartButtonProps = {
  product: Product;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product.inStock) {
    return (
      <button
        disabled
        className="w-full bg-gray-300 text-gray-500 px-6 py-4 rounded-lg font-semibold cursor-not-allowed flex items-center justify-center space-x-2"
      >
        <ShoppingCart className="w-5 h-5" />
        <span>Out of Stock</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleAddToCart}
      className={`w-full px-6 py-4 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
        added
          ? 'bg-green-600 text-white'
          : 'bg-amber-600 hover:bg-amber-700 text-white'
      }`}
    >
      <ShoppingCart className="w-5 h-5" />
      <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
    </button>
  );
}

