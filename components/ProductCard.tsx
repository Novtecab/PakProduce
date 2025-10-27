
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onOrderClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOrderClick }) => {
  return (
    <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 flex flex-col">
      <div className="relative h-56 w-full overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-green-900">{product.name}</h3>
        <p className="mt-2 text-gray-600 flex-grow">{product.description}</p>
        <div className="mt-6">
          <button
            onClick={() => onOrderClick(product)}
            className="w-full bg-green-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 transition-colors"
          >
            Place Export Inquiry
          </button>
        </div>
      </div>
    </div>
  );
};
