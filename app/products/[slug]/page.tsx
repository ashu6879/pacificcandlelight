import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import { products } from '@/data/products';
import { ShoppingCart, Clock, Palette, Sparkles } from 'lucide-react';
import AddToCartButton from './AddToCartButton';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: 'Product Not Found - Pacific Candle',
    };
  }

  return {
    title: `${product.name} - Pacific Candle`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-cream rounded-lg overflow-hidden border border-beige-200 flex items-center justify-center text-9xl">
              🕯️
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(0, 4).map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square bg-cream rounded-lg border border-beige-200 flex items-center justify-center text-2xl cursor-pointer hover:border-amber-400 transition-colors"
                  >
                    🕯️
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="text-sm text-amber-700 font-medium uppercase tracking-wide">
                {product.occasion}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-900 mt-2 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="text-3xl font-bold text-amber-900">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-amber-800/50 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <span className="bg-amber-600 text-white px-3 py-1 rounded text-sm font-semibold">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-beige-200 space-y-4">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-amber-700" />
                <div>
                  <span className="text-sm text-amber-800/70">Scent</span>
                  <p className="font-semibold text-amber-900">{product.scent}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-amber-700" />
                <div>
                  <span className="text-sm text-amber-800/70">Burn Time</span>
                  <p className="font-semibold text-amber-900">{product.burnTime}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Palette className="w-5 h-5 text-amber-700" />
                <div>
                  <span className="text-sm text-amber-800/70">Color</span>
                  <p className="font-semibold text-amber-900">{product.color}</p>
                </div>
              </div>
              <div>
                <span className="text-sm text-amber-800/70">Size</span>
                <p className="font-semibold text-amber-900">{product.size}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">
                Scent Notes
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.scentNotes.map((note, index) => (
                  <span
                    key={index}
                    className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-sm"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">
                Description
              </h3>
              <p className="text-amber-800/80 leading-relaxed">
                {product.longDescription}
              </p>
            </div>

            <AddToCartButton product={product} />

            {!product.inStock && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                This product is currently out of stock.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

