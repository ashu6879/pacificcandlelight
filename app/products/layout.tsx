import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Products - Pacific Candle | Shop Handcrafted Candles',
  description: 'Browse our complete collection of handcrafted candles. Filter by occasion, price, scent, and color. Find the perfect candle for every moment.',
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

