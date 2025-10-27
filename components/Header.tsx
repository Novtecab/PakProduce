
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img className="h-8 w-auto" src="https://em-content.zobj.net/source/microsoft-teams/363/flag-pakistan_1f1f5-1f1f0.png" alt="Pakistani Flag" />
            <span className="ml-3 text-2xl font-bold text-green-800 tracking-tight">PakProduce Exports</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#products" className="text-gray-600 hover:text-green-700 font-medium transition-colors">Products</a>
            <a href="#footer" className="text-gray-600 hover:text-green-700 font-medium transition-colors">About</a>
            <a href="#footer" className="text-gray-600 hover:text-green-700 font-medium transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};
