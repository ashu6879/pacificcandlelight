import { Metadata } from 'next';
import { Package, CheckCircle, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Orders - Pacific Candle',
  description: 'View your order history and track your candle purchases.',
};

// Mock order data
const orders = [
  {
    id: 'ORD-001',
    date: '2024-01-15',
    status: 'Delivered',
    items: [
      { name: 'Romantic Rose Candle', quantity: 2, price: 24.99 },
      { name: 'Lavender Dream Candle', quantity: 1, price: 21.99 },
    ],
    total: 71.97,
  },
  {
    id: 'ORD-002',
    date: '2024-01-10',
    status: 'Delivered',
    items: [
      { name: 'Diwali Festival Candle', quantity: 3, price: 19.99 },
    ],
    total: 59.97,
  },
  {
    id: 'ORD-003',
    date: '2024-01-20',
    status: 'Processing',
    items: [
      { name: 'Handmade Artisan Candle', quantity: 1, price: 39.99 },
      { name: 'Premium Gift Set', quantity: 1, price: 49.99 },
    ],
    total: 89.98,
  },
];

export default function OrdersPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-amber-900 mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-beige-200">
            <Package className="w-24 h-24 text-amber-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-amber-900 mb-4">
              No orders yet
            </h2>
            <p className="text-amber-800/70 mb-8">
              Start shopping to see your orders here!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg p-6 border border-beige-200 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-amber-900 mb-1">
                      Order {order.id}
                    </h2>
                    <p className="text-sm text-amber-800/70">
                      Placed on {new Date(order.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    {order.status === 'Delivered' ? (
                      <span className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                        <CheckCircle className="w-4 h-4" />
                        <span>Delivered</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
                        <Clock className="w-4 h-4" />
                        <span>Processing</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="border-t border-beige-200 pt-4 space-y-2">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between text-amber-800"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-beige-200 pt-4 mt-4 flex justify-between items-center">
                  <span className="text-lg font-semibold text-amber-900">
                    Total
                  </span>
                  <span className="text-xl font-bold text-amber-900">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

