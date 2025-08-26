import React from 'react';
import Head from 'next/head';

const OrdersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Orders - Family App</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1>Your Orders</h1>
      </header>
      <main className="p-4">
        <h2 className="text-2xl mb-4">Order History</h2>
        <ul className="list-disc pl-5">
          {/* production-ready for order list */}
          <li>Order 1</li>
        </ul>
      </main>
    </div>
  );
};

export default OrdersPage;
