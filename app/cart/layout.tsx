import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shopping Cart - Pacific Candle',
  description: 'Review your cart items and proceed to checkout.',
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

