import { Metadata } from 'next';
import { Heart, Leaf, Award, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Pacific Candle | Our Story',
  description: 'Learn about Pacific Candle\'s mission to create handcrafted, eco-friendly candles that bring warmth and light to every moment.',
};

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every candle is handcrafted with care and attention to detail, ensuring the highest quality for our customers.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'We use 100% natural soy wax and essential oils, committed to sustainability and environmental responsibility.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest ingredients go into our candles, creating long-lasting, clean-burning products you can trust.',
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'We believe in building connections and bringing people together through the warm glow of our candles.',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-amber-900 mb-6">
            Our Story
          </h1>
          <p className="text-xl text-amber-800/80 leading-relaxed max-w-3xl mx-auto">
            Pacific Candle was born from a simple belief: that every moment deserves to be illuminated with warmth, beauty, and intention.
          </p>
        </div>

        {/* Brand Story */}
        <section className="mb-16 space-y-6">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-beige-200">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-4">
              The Beginning
            </h2>
            <p className="text-amber-800/80 leading-relaxed mb-4">
              What started as a small passion project in a home kitchen has grown into a beloved brand dedicated to creating handcrafted candles that bring light and joy to homes around the world. Our founder, inspired by the calming ritual of candlelight, began experimenting with natural waxes and essential oils to create candles that were not only beautiful but also good for the environment.
            </p>
            <p className="text-amber-800/80 leading-relaxed">
              Today, Pacific Candle continues to honor those early values: quality craftsmanship, natural ingredients, and a commitment to creating products that enhance life's special moments—whether that's a romantic dinner, a festive celebration, a moment of relaxation, or a thoughtful gift.
            </p>
          </div>
        </section>

        {/* Handmade & Eco-Friendly */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-amber-50 to-beige-100 rounded-lg p-8 border border-beige-200">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-6 text-center">
              Handmade & Eco-Friendly
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-amber-900 mb-3">
                  Handcrafted with Care
                </h3>
                <p className="text-amber-800/80 leading-relaxed">
                  Each candle is carefully hand-poured by our skilled artisans. We take pride in the traditional techniques we use, ensuring that every candle meets our high standards for quality and beauty. No two candles are exactly alike, making each one a unique piece of art.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-amber-900 mb-3">
                  Natural & Sustainable
                </h3>
                <p className="text-amber-800/80 leading-relaxed">
                  We're committed to using only natural, sustainable ingredients. Our candles are made with 100% soy wax, which is renewable, biodegradable, and burns cleaner than paraffin. We use only natural essential oils and phthalate-free fragrances, ensuring a safe and healthy experience for you and your family.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-amber-900 mb-8 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 border border-beige-200 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-amber-900" />
                  </div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-amber-800/80 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Mission */}
        <section className="bg-white rounded-lg p-8 shadow-sm border border-beige-200">
          <h2 className="text-3xl font-serif font-bold text-amber-900 mb-6 text-center">
            Our Mission
          </h2>
          <p className="text-amber-800/80 leading-relaxed text-center max-w-3xl mx-auto text-lg">
            To create beautiful, handcrafted candles that bring warmth, light, and joy to every moment. We believe in the power of candlelight to transform spaces, create ambiance, and enhance life's special occasions. Through our commitment to quality, sustainability, and craftsmanship, we aim to be your trusted companion in lighting up life's most meaningful moments.
          </p>
        </section>
      </div>
    </div>
  );
}

