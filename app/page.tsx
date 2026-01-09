import Link from 'next/link';
import { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Star, Sparkles, Gift, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Home - Pacific Candle | Light up every moment',
  description: 'Discover handcrafted candles for every occasion. Romantic, festive, aromatherapy, and luxury candles made with love and natural ingredients.',
};

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  const occasions = [
    {
      name: 'Romantic',
      icon: Heart,
      description: 'Perfect for intimate moments',
      href: '/products?occasion=romantic',
      color: 'bg-pink-100 text-pink-800',
    },
    {
      name: 'Festive',
      icon: Sparkles,
      description: 'Celebrate special occasions',
      href: '/products?occasion=festive',
      color: 'bg-amber-100 text-amber-800',
    },
    {
      name: 'Aromatherapy',
      icon: Star,
      description: 'Relax and rejuvenate',
      href: '/products?occasion=aromatherapy',
      color: 'bg-purple-100 text-purple-800',
    },
    {
      name: 'Gift',
      icon: Gift,
      description: 'Perfect presents',
      href: '/products?occasion=gift',
      color: 'bg-rose-100 text-rose-800',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'The Romantic Rose candle transformed our date night. Absolutely beautiful!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      text: 'Best candles I\'ve ever purchased. The quality and scent are exceptional.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      text: 'Perfect for my meditation practice. The Lavender Dream is so calming.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-cream to-beige-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-amber-900 leading-tight">
              Light up every moment
            </h1>
            <p className="text-xl md:text-2xl text-amber-800/80 max-w-2xl mx-auto">
              Handcrafted candles made with love, natural ingredients, and care for every occasion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/products"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Shop Now
              </Link>
              <Link
                href="/about"
                className="bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-amber-800/70">
              Handpicked favorites from our collection
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Shop by Occasion
            </h2>
            <p className="text-lg text-amber-800/70">
              Find the perfect candle for any moment
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {occasions.map((occasion) => {
              const Icon = occasion.icon;
              return (
                <Link
                  key={occasion.name}
                  href={occasion.href}
                  className="group bg-cream border-2 border-beige-200 rounded-lg p-8 text-center hover:border-amber-400 hover:shadow-lg transition-all"
                >
                  <div className={`w-16 h-16 ${occasion.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-2">
                    {occasion.name}
                  </h3>
                  <p className="text-amber-800/70 text-sm">
                    {occasion.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Best Sellers
            </h2>
            <p className="text-lg text-amber-800/70">
              Customer favorites that light up homes everywhere
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-amber-800/70">
              Real experiences from candle lovers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-cream border border-beige-200 rounded-lg p-6 shadow-sm"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
                <p className="text-amber-800 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="text-amber-900 font-semibold">
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-beige-100">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-serif font-bold text-amber-900">
              Stay in the Glow
            </h2>
            <p className="text-lg text-amber-800/70">
              Subscribe to our newsletter for exclusive offers, new arrivals, and candle care tips
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-beige-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
              />
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
