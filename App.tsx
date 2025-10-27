
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { PRODUCTS } from './constants';
import type { Product } from './types';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="bg-stone-50 min-h-screen font-sans text-gray-800">
      <Header />
      <main>
        <Hero />
        <ProductGrid products={PRODUCTS} onOrderClick={handleOrderClick} />
      </main>
      <Footer />
      {isModalOpen && selectedProduct && (
        <OrderModal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
