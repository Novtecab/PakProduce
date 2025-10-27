
import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onOrderClick: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onOrderClick }) => {
  return (
    <div id="products" className="bg-stone-100 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-green-900 sm:text-4xl">Our Export Range</h2>
          <p className="mt-4 text-lg text-gray-600">A selection of our finest products available for international shipping.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOrderClick={onOrderClick} />
          ))}
        </div>
      </div>
    </div>
  );
};
