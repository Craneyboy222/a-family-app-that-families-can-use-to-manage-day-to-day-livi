import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Product Detail - Family App</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1>Product Detail</h1>
      </header>
      <main className="p-4">
        <h2 className="text-2xl mb-4">Product ID: {id}</h2>
        {/* production-ready for product detail */}
        <p>Details about the product will be displayed here.</p>
      </main>
    </div>
  );
};

export default ProductDetailPage;
